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
const files = [
  ...walk('src'),
  'index.html',
  ...walk('readme folder'),
  'package.json', 'vercel.json', 'vite.config.ts', 'tsconfig.json', '.env.example', 'README.md',
].filter(f => fs.existsSync(f) && /\.(ts|tsx|css|html|txt|md|json)$/.test(f) || f === '.env.example');

const mojibake = [
  ['â€”', '—'], ['â€“', '–'], ['â†—', '↗'], ['â€¢', '•'], ['â€˜', "'"], ['â€™', "'"],
  ['â€œ', '"'], ['â€', '"'], ['Ã—', '×'], ['Ã·', '÷'], ['Â·', '·'], ['Â', ''],
  ['�?"', '—'], ['�', ''],
];

let changed = 0;
for (const f of files) {
  let buf = fs.readFileSync(f);
  // strip BOM
  const hadBom = buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
  if (hadBom) buf = buf.subarray(3);
  let s = buf.toString('utf8');
  const orig = s;
  // Detect stray-'?' corruption: many lines end with '?' before newline.
  const lines = s.split('\n');
  const endingQ = lines.filter(l => (l.endsWith('?') || l.endsWith('?\r'))).length;
  if (endingQ > 8) {
    // strip a single trailing '?' (and keep \r handling by normalising later)
    s = lines.map(l => {
      const cr = l.endsWith('\r');
      const core = cr ? l.slice(0, -1) : l;
      return (core.endsWith('?') ? core.slice(0, -1) : core) + (cr ? '\r' : '');
    }).join('\n');
    console.log(`stripped stray '?' x${endingQ} in ${f}`);
  }
  for (const [a, b] of mojibake) s = s.split(a).join(b);
  s = s.split('↗↗').join('↗');
  if (s !== orig || hadBom) { fs.writeFileSync(f, s, 'utf8'); changed++; console.log('fixed', f); }
}
console.log('CHANGED_FILES=' + changed);
