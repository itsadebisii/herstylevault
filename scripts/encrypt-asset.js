/* Encrypts one PDF so it can live in the public repo safely (AES-256-GCM, same layout as the Wardrobe Detox Guide).
   Usage:  ASSET_KEY="your-secret" node scripts/encrypt-asset.js path/to/file.pdf netlify/functions/assets/name.enc [salt]
   The same secret must be set in Netlify (Site configuration > Environment variables). */
const fs = require('fs'), crypto = require('crypto');
const [src, out, salt] = [process.argv[2], process.argv[3], process.argv[4] || 'hsv-coloring-v1'], key = process.env.ASSET_KEY;
if (!src || !out || !key) { console.error('Usage: ASSET_KEY="secret" node scripts/encrypt-asset.js in.pdf out.enc [salt]'); process.exit(1); }
const k = crypto.scryptSync(key, salt, 32), iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', k, iv);
const enc = Buffer.concat([c.update(fs.readFileSync(src)), c.final()]);
fs.writeFileSync(out, Buffer.concat([iv, c.getAuthTag(), enc]));
console.log('Wrote', out, (fs.statSync(out).size / 1e6).toFixed(2) + ' MB');
