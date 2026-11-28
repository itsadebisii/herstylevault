// Delivers The HerStyleVault Coloring Book (PDF) after a paid Stripe Checkout.
// The file is bigger than one function response can carry (6 MB), so it is sent in parts and the download page joins them.
// GET /.netlify/functions/get-coloring-book?session_id=cs_...&check=1        -> { ok: true, parts: N }
// GET /.netlify/functions/get-coloring-book?session_id=cs_...&part=0..N-1    -> that slice of the PDF
// Needs Netlify env vars: STRIPE_SECRET_KEY (already used by the report) and COLORING_KEY (decrypts assets/coloring-book.enc).
// Optional: COLORING_PRICE_CENTS (default 1499, the $14.99 Digital PDF).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PRICE_CENTS = parseInt(process.env.COLORING_PRICE_CENTS || '1499', 10);
const PART_BYTES = 3 * 1024 * 1024; // 3 MB of PDF = about 4 MB once encoded, safely under the 6 MB limit

const json = (code, obj) => ({ statusCode: code, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(obj) });

async function verifyPurchase(sessionId) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return { ok: false, code: 500, error: 'not_configured' };
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId || '')) return { ok: false, code: 400, error: 'bad_session' };
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions/' + encodeURIComponent(sessionId) + '?expand[]=line_items', {
    headers: { Authorization: 'Bearer ' + secret }
  });
  if (!r.ok) return { ok: false, code: 404, error: 'not_found' };
  const s = await r.json();
  // 'no_payment_required' is what Stripe reports when a 100%-off code covers the whole order (test purchases). It only counts once checkout is complete.
  const settled = s.payment_status === 'paid' || (s.payment_status === 'no_payment_required' && s.status === 'complete');
  if (!settled) return { ok: false, code: 402, error: 'not_paid' };
  const items = (s.line_items && s.line_items.data) || [];
  // Other products also use Stripe, so make sure this purchase is really the coloring book.
  const isBook = items.some((li) => li.price && li.price.unit_amount === PRICE_CENTS && li.price.currency === 'usd');
  if (!isBook) return { ok: false, code: 403, error: 'wrong_product' };
  return { ok: true };
}

function readBook() {
  const key = process.env.COLORING_KEY;
  if (!key) throw new Error('COLORING_KEY missing');
  const candidates = [
    path.join(process.env.LAMBDA_TASK_ROOT || '', 'netlify/functions/assets/coloring-book.enc'),
    path.join(__dirname, 'assets/coloring-book.enc'),
    path.join(process.cwd(), 'netlify/functions/assets/coloring-book.enc')
  ];
  const file = candidates.find((f) => f && fs.existsSync(f));
  if (!file) throw new Error('coloring-book.enc not found');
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
    const out = { stripeKey: !!process.env.STRIPE_SECRET_KEY, coloringKey: !!process.env.COLORING_KEY, book: 'unknown' };
    try { const pdf = readBook(); out.book = pdf.subarray(0, 4).toString() === '%PDF' ? 'ok' : 'bad'; } catch (e) { out.book = String(e.message || 'error').slice(0, 40); }
    out.ok = out.stripeKey && out.coloringKey && out.book === 'ok';
    return json(out.ok ? 200 : 500, out);
  }
  try {
    const v = await verifyPurchase(qs.session_id);
    if (!v.ok) return json(v.code, { ok: false, error: v.error });
    const pdf = readBook();
    const parts = Math.ceil(pdf.length / PART_BYTES);
    if (qs.check) return json(200, { ok: true, parts, bytes: pdf.length });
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
