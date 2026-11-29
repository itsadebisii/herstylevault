// Delivers the paid Wardrobe Detox downloads after a verified Stripe Checkout: the Workbook, the Shopping Planner,
// and the Complete Bundle (Guide + Quick Card + Workbook + Planner). The Quick Card sold alone uses get-quick-card.js.
// GET ?session_id=cs_...&check=1                     -> { ok, kind, items: [{ key, label, file, parts }], summary }
// GET ?session_id=cs_...&item=guide&part=0..N-1      -> that slice of that file
// Env vars: STRIPE_SECRET_KEY (already set), QUICKCARD_KEY (quick-card.enc), DETOX_KEY (guide.enc, workbook.enc, planner.enc).
// The price on the order says which product it was. These must equal the Stripe Payment Link prices:
//   Workbook $13.99, Shopping Planner $8.99, Complete Bundle $47.99 (change with the env vars below if you change the price).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
// A pasted key sometimes carries extra text: spaces, quotes, a line break, or the variable's own name ("NAME=value"). Tidy it so those slips do not lock the files.
function cleanKey(v, name) {
  let s = String(v == null ? '' : v).trim().replace(/^["']+|["']+$/g, '').trim();
  if (name && s.toUpperCase().startsWith(name.toUpperCase() + '=')) s = s.slice(name.length + 1).trim();
  return s.replace(/^["']+|["']+$/g, '');
}

const cents = (name, dflt) => parseInt(process.env[name] || dflt, 10);
const FILES = {
  guide:    { label: 'The Wardrobe Detox Guide', file: 'guide.enc', keyEnv: 'DETOX_KEY', salt: 'hsv-detox-v1', name: 'HerStyleVault-Wardrobe-Detox-Guide.pdf' },
  quickcard:{ label: 'The Wardrobe Detox Quick Card', file: 'quick-card.enc', keyEnv: 'QUICKCARD_KEY', salt: 'hsv-quickcard-v1', name: 'HerStyleVault-Wardrobe-Detox-Quick-Card.pdf' },
  workbook: { label: 'The Wardrobe Detox Workbook: Closet to Outfits', file: 'workbook.enc', keyEnv: 'DETOX_KEY', salt: 'hsv-detox-v1', name: 'HerStyleVault-Wardrobe-Detox-Workbook.pdf' },
  planner:  { label: 'The Wardrobe Detox Shopping Planner', file: 'planner.enc', keyEnv: 'DETOX_KEY', salt: 'hsv-detox-v1', name: 'HerStyleVault-Wardrobe-Detox-Shopping-Planner.pdf' }
};
function products() {
  const p = {};
  p[cents('DETOX_WORKBOOK_CENTS', '1399')] = { key: 'workbook', name: 'The Wardrobe Detox Workbook: Closet to Outfits', items: ['workbook', 'app'], tabs: ['wb'] };
  p[cents('DETOX_PLANNER_CENTS', '899')] = { key: 'planner', name: 'The Wardrobe Detox Shopping Planner', items: ['planner', 'app'], tabs: ['sp'] };
  p[cents('DETOX_BUNDLE_CENTS', '4799')] = { key: 'bundle', name: 'The Complete Wardrobe Detox Bundle', items: ['guide', 'quickcard', 'workbook', 'planner', 'app'], tabs: ['qc', 'wb', 'sp'] };
  p[cents('DETOX_QUICKCARD_CENTS', '999')] = { key: 'quickcard', name: 'The Wardrobe Detox Quick Card', items: ['app'], tabs: ['qc'] };
  return p;
}
const APP = { label: 'The Wardrobe Detox app for your phone', name: 'wardrobe-detox-app.html', shell: 'app-shell.enc', tabs: { qc: 'app-qc.enc', wb: 'app-wb.enc', sp: 'app-sp.enc' } };
const PART_BYTES = 3 * 1024 * 1024;
const json = (code, obj) => ({ statusCode: code, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(obj) });

async function verifyPurchase(sessionId) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return { ok: false, code: 500, error: 'not_configured' };
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId || '')) return { ok: false, code: 400, error: 'bad_session' };
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions/' + encodeURIComponent(sessionId) + '?expand[]=line_items&expand[]=payment_intent.latest_charge', { headers: { Authorization: 'Bearer ' + secret } });
  if (!r.ok) return { ok: false, code: 404, error: 'not_found' };
  const s = await r.json();
  const settled = s.payment_status === 'paid' || (s.payment_status === 'no_payment_required' && s.status === 'complete');
  if (!settled) return { ok: false, code: 402, error: 'not_paid' };
  const P = products();
  const items = (s.line_items && s.line_items.data) || [];
  const li = items.find((x) => x.price && x.price.currency === 'usd' && P[x.price.unit_amount]);
  if (!li) return { ok: false, code: 403, error: 'wrong_product' };
  const product = P[li.price.unit_amount];
  return { ok: true, product, summary: summarize(s, product, li) };
}
function maskEmail(e) { const m = String(e || '').match(/^([^@]+)@([^.]+)\.(.+)$/); return m ? m[1][0] + '***@' + m[2][0] + '***.' + m[3] : ''; }
function summarize(s, product, li) {
  const cd = s.customer_details || {};
  const charge = s.payment_intent && typeof s.payment_intent === 'object' && s.payment_intent.latest_charge;
  const card = charge && charge.payment_method_details && charge.payment_method_details.card;
  return { product: product.name, quantity: li.quantity || 1, amount: s.amount_total, currency: s.currency, date: s.created ? new Date(s.created * 1000).toISOString() : '',
    email: maskEmail(cd.email), firstName: String(cd.name || '').split(/\s+/)[0] || '', card: card ? { brand: card.brand, last4: card.last4 } : null };
}
function readAsset(file, keyEnv, salt) {
  const key = cleanKey(process.env[keyEnv], keyEnv);
  if (!key) throw new Error(keyEnv + ' missing');
  const candidates = [path.join(process.env.LAMBDA_TASK_ROOT || '', 'netlify/functions/assets/' + file), path.join(__dirname, 'assets/' + file), path.join(process.cwd(), 'netlify/functions/assets/' + file)];
  const found = candidates.find((c) => c && fs.existsSync(c));
  if (!found) throw new Error(file + ' not found');
  const buf = fs.readFileSync(found);
  const d = crypto.createDecipheriv('aes-256-gcm', crypto.scryptSync(key, salt, 32), buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
}
function readFile(k) { const f = FILES[k]; return readAsset(f.file, f.keyEnv, f.salt); }
// The phone app is assembled for each order: the shell plus only the tools that were bought.
function readApp(tabs) {
  const shell = readAsset(APP.shell, 'DETOX_KEY', 'hsv-detox-v1').toString('utf8');
  const mods = tabs.map((t) => readAsset(APP.tabs[t], 'DETOX_KEY', 'hsv-detox-v1').toString('utf8')).join('\n');
  return Buffer.from(shell.replace('<!--MODULES-->', () => mods).replace('/*HSV_TABS*/', () => 'window.HSV_TABS=' + JSON.stringify(tabs) + ';'), 'utf8');
}
function readItem(k, product) { return k === 'app' ? readApp(product.tabs) : readFile(k); }

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') return json(405, { error: 'method' });
  const qs = event.queryStringParameters || {};
  if (qs.health) { // /.netlify/functions/get-detox?health=1  shows only ok / what is missing, never a file
    const out = { stripeKey: !!process.env.STRIPE_SECRET_KEY, files: {} };
    Object.keys(FILES).forEach((k) => { try { out.files[k] = readFile(k).subarray(0, 4).toString() === '%PDF' ? 'ok' : 'bad'; } catch (e) { out.files[k] = String(e.message || 'error').slice(0, 40); } });
    try { out.files.app = readApp(['qc', 'wb', 'sp']).subarray(0, 4).toString() === '<!DO' ? 'ok' : 'bad'; } catch (e) { out.files.app = String(e.message || 'error').slice(0, 40); }
    out.ok = out.stripeKey && Object.keys(out.files).every((k) => out.files[k] === 'ok');
    return json(out.ok ? 200 : 500, out);
  }
  try {
    const v = await verifyPurchase(qs.session_id);
    if (!v.ok) return json(v.code, { ok: false, error: v.error });
    const keys = v.product.items;
    if (qs.check) {
      const list = keys.map((k) => (k === 'app' ? { key: 'app', label: APP.label, file: APP.name, web: true, tabs: v.product.tabs, parts: Math.ceil(readApp(v.product.tabs).length / PART_BYTES) } : { key: k, label: FILES[k].label, file: FILES[k].name, web: false, parts: Math.ceil(readFile(k).length / PART_BYTES) }));
      return json(200, { ok: true, kind: v.product.key, items: list, summary: v.summary });
    }
    if (!keys.includes(qs.item)) return json(403, { ok: false, error: 'not_in_order' });
    const pdf = readItem(qs.item, v.product), parts = Math.ceil(pdf.length / PART_BYTES), n = parseInt(qs.part, 10);
    if (!(n >= 0 && n < parts)) return json(400, { ok: false, error: 'bad_part' });
    return { statusCode: 200, isBase64Encoded: true, headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'private, max-age=0, must-revalidate', 'X-Robots-Tag': 'noindex' }, body: pdf.subarray(n * PART_BYTES, (n + 1) * PART_BYTES).toString('base64') };
  } catch (e) { return json(500, { ok: false, error: 'server' }); }
};
