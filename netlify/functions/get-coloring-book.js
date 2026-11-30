// Delivers the HerStyleVault coloring books (PDF) after a paid Stripe Checkout.
// The file is bigger than one function response can carry (6 MB), so it is sent in parts and the download page joins them.
// GET /.netlify/functions/get-coloring-book?session_id=cs_...&check=1        -> { ok: true, parts: N }
// GET /.netlify/functions/get-coloring-book?session_id=cs_...&part=0..N-1    -> that slice of the PDF
// Needs Netlify env vars: STRIPE_SECRET_KEY (already used by the report) and COLORING_KEY (decrypts assets/coloring-book.enc).
// One page handles every Coloring Book Payment Link (Edition 001 and Edition 002). The price on the order tells us which product it was:
//   Edition 001: $14.99 digital, $34.99 digital + paper, $29.99 paper, $44.99 hard.
//   Edition 002: $12.99 digital, $32.99 digital + paper, $27.99 paper, $42.99 hard.
//   Both editions: $27.98 both digital, $87.98 both hardcovers.
// "books" lists the PDFs the buyer gets (digital orders only). Paper and hard copies ship and have no download.
// GET ...?session_id=cs_...&check=1                -> { ok, books: [{ id, name, file, parts }], ... }
// GET ...?session_id=cs_...&book=001|002&part=N    -> that slice of that book's PDF (book defaults to 001)
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
// A pasted key sometimes carries extra text: spaces, quotes, a line break, or the variable's own name ("NAME=value"). Tidy it so those slips do not lock the files.
function cleanKey(v, name) {
  let s = String(v == null ? '' : v).trim().replace(/^["']+|["']+$/g, '').trim();
  if (name && s.toUpperCase().startsWith(name.toUpperCase() + '=')) s = s.slice(name.length + 1).trim();
  return s.replace(/^["']+|["']+$/g, '');
}

const BOOKS = {
  '001': { file: 'coloring-book.enc', name: 'The Coloring Book: Fashion & Cocktails (Edition 001)', download: 'The-Coloring-Book-Fashion-and-Cocktails-Edition-001.pdf' },
  '002': { file: 'coloring-book-002.enc', name: 'The Coloring Book: Wherever She\u2019s Going (Edition 002)', download: 'The-Coloring-Book-Wherever-Shes-Going-Edition-002.pdf' }
};
const PRODUCTS = {
  // Edition 001
  1499: { key: 'digital', name: 'The Coloring Book: Fashion & Cocktails, Digital PDF', books: ['001'], ships: false },
  3499: { key: 'bundle', name: 'The Coloring Book: Fashion & Cocktails, Digital PDF + Paper Copy', books: ['001'], ships: true },
  2999: { key: 'paper', name: 'The Coloring Book: Fashion & Cocktails, Paper Copy', books: [], ships: true },
  4499: { key: 'hard', name: 'The Coloring Book: Fashion & Cocktails, Hard Copy', books: [], ships: true },
  // Edition 002: Wherever She's Going
  1299: { key: 'digital', name: 'The Coloring Book: Wherever She\u2019s Going, Digital PDF', books: ['002'], ships: false },
  3299: { key: 'bundle', name: 'The Coloring Book: Wherever She\u2019s Going, Digital PDF + Paper Copy', books: ['002'], ships: true },
  2799: { key: 'paper', name: 'The Coloring Book: Wherever She\u2019s Going, Paper Copy', books: [], ships: true },
  4299: { key: 'hard', name: 'The Coloring Book: Wherever She\u2019s Going, Hard Copy', books: [], ships: true },
  // Both editions
  2798: { key: 'both-digital', name: 'The Coloring Books: Locker Room, Editions 001 and 002, Digital PDFs', books: ['001', '002'], ships: false },
  8798: { key: 'both-hard', name: 'The Coloring Books: Locker Room, Editions 001 and 002, Hard Copies', books: [], ships: true }
};
const PART_BYTES = 3 * 1024 * 1024; // 3 MB of PDF = about 4 MB once encoded, safely under the 6 MB limit

const json = (code, obj) => ({ statusCode: code, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(obj) });

async function verifyPurchase(sessionId) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return { ok: false, code: 500, error: 'not_configured' };
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId || '')) return { ok: false, code: 400, error: 'bad_session' };
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions/' + encodeURIComponent(sessionId) + '?expand[]=line_items&expand[]=payment_intent.latest_charge', {
    headers: { Authorization: 'Bearer ' + secret }
  });
  if (!r.ok) return { ok: false, code: 404, error: 'not_found' };
  const s = await r.json();
  // 'no_payment_required' is what Stripe reports when a 100%-off code covers the whole order (test purchases). It only counts once checkout is complete.
  const settled = s.payment_status === 'paid' || (s.payment_status === 'no_payment_required' && s.status === 'complete');
  if (!settled) return { ok: false, code: 402, error: 'not_paid' };
  const items = (s.line_items && s.line_items.data) || [];
  // Other products also use Stripe, so make sure this purchase is really one of the coloring book links.
  const li = items.find((x) => x.price && x.price.currency === 'usd' && PRODUCTS[x.price.unit_amount]);
  if (!li) return { ok: false, code: 403, error: 'wrong_product' };
  const product = PRODUCTS[li.price.unit_amount];
  return { ok: true, product, summary: summarize(s, product, li) };
}

// What the confirmation page may show. The page link is the only key to it, so the email is masked and no full address or card number is sent.
function maskEmail(e) {
  const m = String(e || '').match(/^([^@]+)@([^.]+)\.(.+)$/);
  return m ? m[1][0] + '***@' + m[2][0] + '***.' + m[3] : '';
}
function summarize(s, product, li) {
  const cd = s.customer_details || {};
  const charge = s.payment_intent && typeof s.payment_intent === 'object' && s.payment_intent.latest_charge;
  const card = charge && charge.payment_method_details && charge.payment_method_details.card;
  const sd = s.shipping_details || (s.collected_information && s.collected_information.shipping_details) || null;
  const addr = sd && sd.address || null;
  return {
    product: product.name,
    quantity: li.quantity || 1,
    amount: s.amount_total,
    currency: s.currency,
    date: s.created ? new Date(s.created * 1000).toISOString() : '',
    email: maskEmail(cd.email),
    firstName: String(cd.name || '').split(/\s+/)[0] || '',
    card: card ? { brand: card.brand, last4: card.last4 } : null,
    shipTo: addr ? { city: addr.city || '', state: addr.state || '', zip: addr.postal_code || '' } : null
  };
}

function readBook(id) {
  const book = BOOKS[id];
  if (!book) throw new Error('unknown book');
  const key = cleanKey(process.env.COLORING_KEY, 'COLORING_KEY');
  if (!key) throw new Error('COLORING_KEY missing');
  const candidates = [
    path.join(process.env.LAMBDA_TASK_ROOT || '', 'netlify/functions/assets/' + book.file),
    path.join(__dirname, 'assets/' + book.file),
    path.join(process.cwd(), 'netlify/functions/assets/' + book.file)
  ];
  const file = candidates.find((f) => f && fs.existsSync(f));
  if (!file) throw new Error(book.file + ' not found');
  const buf = fs.readFileSync(file);
  const iv = buf.subarray(0, 12), tag = buf.subarray(12, 28), data = buf.subarray(28);
  const d = crypto.createDecipheriv('aes-256-gcm', crypto.scryptSync(key, 'hsv-coloring-v1', 32), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]);
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') return json(405, { error: 'method' });
  const qs = event.queryStringParameters || {};
  // Setup check you can open in a browser: /.netlify/functions/get-coloring-book?health=1  (shows only ok / what is missing, never the file)
  if (qs.health) {
    const out = { stripeKey: !!process.env.STRIPE_SECRET_KEY, coloringKey: !!process.env.COLORING_KEY, context: process.env.CONTEXT || 'unknown', book: 'unknown', book002: 'unknown' };
    try { const pdf = readBook('001'); out.book = pdf.subarray(0, 4).toString() === '%PDF' ? 'ok' : 'bad'; } catch (e) { out.book = String(e.message || 'error').slice(0, 40); }
    try { const pdf = readBook('002'); out.book002 = pdf.subarray(0, 4).toString() === '%PDF' ? 'ok' : 'bad'; } catch (e) { out.book002 = String(e.message || 'error').slice(0, 40); }
    out.ok = out.stripeKey && out.coloringKey && out.book === 'ok' && out.book002 === 'ok';
    return json(out.ok ? 200 : 500, out);
  }
  try {
    const v = await verifyPurchase(qs.session_id);
    if (!v.ok) return json(v.code, { ok: false, error: v.error });
    const wanted = v.product.books;
    const digital = wanted.length > 0;
    if (qs.check) {
      const books = wanted.map((id) => {
        const pdf = readBook(id);
        return { id, name: BOOKS[id].name, file: BOOKS[id].download, parts: Math.ceil(pdf.length / PART_BYTES) };
      });
      return json(200, { ok: true, kind: v.product.key, digital, ships: v.product.ships, books, parts: books.length ? books[0].parts : 0, summary: v.summary });
    }
    if (!digital) return json(403, { ok: false, error: 'no_download' });
    const id = qs.book || wanted[0];
    if (!wanted.includes(id)) return json(403, { ok: false, error: 'not_in_order' });
    const pdf = readBook(id);
    const parts = Math.ceil(pdf.length / PART_BYTES);
    const n = parseInt(qs.part, 10);
    if (!(n >= 0 && n < parts)) return json(400, { ok: false, error: 'bad_part' });
    return {
      statusCode: 200,
      isBase64Encoded: true,
      headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'private, max-age=0, must-revalidate', 'X-Robots-Tag': 'noindex' },
      body: pdf.subarray(n * PART_BYTES, (n + 1) * PART_BYTES).toString('base64')
    };
  } catch (e) {
    return json(500, { ok: false, error: 'server' });
  }
};
