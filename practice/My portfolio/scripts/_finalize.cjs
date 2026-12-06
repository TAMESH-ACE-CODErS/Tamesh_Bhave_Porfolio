const fs = require('fs');
const path = require('path');
function walk(d, out = []) {
  if (!fs.existsSync(d)) return out;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!['node_modules', 'dist', '.git', '.playwright-cli'].includes(e.name)) walk(p, out); }
    else out.push(p);
  }
  return out;
}
const files = [...walk('src'), 'index.html', ...walk('readme folder')].filter(f => /\.(ts|tsx|css|html|txt|md|json)$/.test(f));
let changed = 0;
for (const f of files) {
  let buf = fs.readFileSync(f);
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) buf = buf.subarray(3);
  let s = buf.toString('utf8').replace(/\r\n/g, '\n');
  const before = s;
  // drop trailing lines that are only '?' artifacts
  s = s.replace(/(?:\n\?[ \t]*)+\s*$/, '\n');
  // collapse accidental double '?' on text lines is NOT done here (code could contain ??)
  if (!s.endsWith('\n')) s += '\n';
  if (s !== before) { fs.writeFileSync(f, s, 'utf8'); changed++; console.log('finalized', f); }
}
console.log('FINALIZED=' + changed);
