const fs = require('fs');
const path = require('path');
function walk(d, out = []) {
  if (!fs.existsSync(d)) return out;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== 'dist' && e.name !== '.git') walk(p, out); }
    else out.push(p);
  }
  return out;
}
const files = [...walk('src'), 'index.html', ...walk('readme folder')].filter(f => /\.(ts|tsx|css|html|txt|md|json)$/.test(f));
let hits = 0;
for (const f of files) {
  const buf = fs.readFileSync(f);
  const s = buf.toString('utf8');
  const bom = buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
  const lines = s.split(/\r?\n/);
  lines.forEach((line, i) => {
    const bad = [];
    if (line.includes('\uFFFD')) bad.push('REPL');
    if (/Ã|â€|â†|Â/.test(line)) bad.push('MOJIBAKE');
    if (/\u00e2/.test(line)) bad.push('A-CIRC');
    if (bad.length) { console.log(`${f}:${i + 1} [${bad.join(',')}] ${line.trim().slice(0, 160)}`); hits++; }
  });
  if (bom) console.log(`${f}: BOM`);
  // check trailing ? artifact: lines ending with '?' char that is actually CR?
  const rawLines = buf.toString('binary').split('\n');
  let q = 0;
  // detect '?\r' sequences count
  const qCount = (buf.toString('binary').match(/\?\r/g) || []).length;
  if (qCount > 5) console.log(`${f}: suspicious '?<CR>' count=${qCount}`);
}
console.log('HITS=' + hits + ' FILES=' + files.length);
// hex dump first 120 bytes of index.html and SocialMatrix
for (const f of ['index.html', 'src/features/social/SocialMatrix.tsx']) {
  const b = fs.readFileSync(f);
  console.log(f, 'first bytes:', [...b.subarray(0, 60)].map(x => x.toString(16).padStart(2, '0')).join(' '));
  console.log(f, 'has CR?', b.includes(13), 'has LF?', b.includes(10), 'questionmarks=', (b.toString('binary').match(/\?/g) || []).length);
}
