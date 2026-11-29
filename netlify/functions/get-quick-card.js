// Delivers The Wardrobe Detox Quick Card (PDF) after a paid Stripe Checkout.
// The file is small, but it is still sent in parts so the same download page logic works if it ever grows.
// GET /.netlify/functions/get-quick-card?session_id=cs_...&check=1        -> { ok: true, parts: N }
// GET /.netlify/functions/get-quick-card?session_id=cs_...&part=0..N-1    -> that slice of the PDF
// Needs Netlify env vars: STRIPE_SECRET_KEY (already used by the report) and QUICKCARD_KEY (decrypts assets/quick-card.enc).
// The price on the order tells us it is the Quick Card: $9.99.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
// A pasted key sometimes carries extra text: spaces, quotes, a line break, or the variable's own name ("NAME=value"). Tidy it so those slips do not lock the files.
function cleanKey(v, name) {
  let s = String(v == null ? '' : v).trim().replace(/^["']+|["']+$/g, '').trim();
  if (name && s.toUpperCase().startsWith(name.toUpperCase() + '=')) s = s.slice(name.length + 1).trim();
  return s.replace(/^["']+|["']+$/g, '');
}

const PRODUCTS = {
  999: { key: 'quickcard', name: 'The Wardrobe Detox Quick Card (printable PDF)', digital: true, ships: false }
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
  // Other products also use Stripe, so make sure this purchase is really one of the Quick Card link.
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

function readCard() {
  const key = cleanKey(process.env.QUICKCARD_KEY, 'QUICKCARD_KEY');
  if (!key) throw new Error('QUICKCARD_KEY missing');
  const candidates = [
    path.join(process.env.LAMBDA_TASK_ROOT || '', 'netlify/functions/assets/quick-card.enc'),
    path.join(__dirname, 'assets/quick-card.enc'),
    path.join(process.cwd(), 'netlify/functions/assets/quick-card.enc')
  ];
  const file = candidates.find((f) => f && fs.existsSync(f));
  if (!file) throw new Error('quick-card.enc not found');
  const buf = fs.readFileSync(file);
  const iv = buf.subarray(0, 12), tag = buf.subarray(12, 28), data = buf.subarray(28);
  const d = crypto.createDecipheriv('aes-256-gcm', crypto.scryptSync(key, 'hsv-quickcard-v1', 32), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]);
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') return json(405, { error: 'method' });
  const qs = event.queryStringParameters || {};
  // Setup check you can open in a browser: /.netlify/functions/get-quick-card?health=1  (shows only ok / what is missing, never the file)
  if (qs.health) {
    const out = { stripeKey: !!process.env.STRIPE_SECRET_KEY, quickKey: !!process.env.QUICKCARD_KEY, context: process.env.CONTEXT || 'unknown', card: 'unknown' };
    try { const pdf = readCard(); out.card = pdf.subarray(0, 4).toString() === '%PDF' ? 'ok' : 'bad'; } catch (e) { out.card = String(e.message || 'error').slice(0, 40); }
    out.ok = out.stripeKey && out.quickKey && out.card === 'ok';
    return json(out.ok ? 200 : 500, out);
  }
  try {
    const v = await verifyPurchase(qs.session_id);
    if (!v.ok) return json(v.code, { ok: false, error: v.error });
    const pdf = v.product.digital ? readCard() : Buffer.alloc(0);
    const parts = Math.ceil(pdf.length / PART_BYTES);
    if (qs.check) return json(200, { ok: true, kind: v.product.key, digital: v.product.digital, ships: v.product.ships, parts: v.product.digital ? parts : 0, summary: v.summary });
    if (!v.product.digital) return json(403, { ok: false, error: 'no_download' });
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
