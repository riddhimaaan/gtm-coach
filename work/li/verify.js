// Checks the LinkedIn knowledge files: quoted strings exist in sources, file links resolve, word counts.
// Usage: node verify.js <kb dir> <sources dir>
const fs = require('fs');
const path = require('path');
const kb = process.argv[2];
const src = process.argv[3];

function walk(d, out) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p, out);
    else if (/\.(md|txt)$/.test(f.name)) out.push(p);
  }
  return out;
}
const norm = s => s.toLowerCase()
  .replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"')
  .replace(/&nbsp;|\u00a0/g, ' ').replace(/[^a-z0-9%$' ]+/g, ' ').replace(/\s+/g, ' ').trim();

const corpus = walk(src, []).map(p => ({ p, t: norm(fs.readFileSync(p, 'utf8')) }));
const files = fs.readdirSync(kb).filter(f => f.endsWith('.md')).sort();
let total = 0, miss = 0, words = 0;
for (const f of files) {
  const text = fs.readFileSync(path.join(kb, f), 'utf8');
  words += text.split(/\s+/).filter(Boolean).length;
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    const re = /["\u201c]([^"\u201c\u201d]{18,}?)["\u201d]/g;
    let m;
    while ((m = re.exec(line))) {
      const q = m[1];
      // a quote with "..." in it is checked part by part
      const parts = q.split(/\s*(?:\.\.\.|\u2026|\[[^\]]*\])\s*/).map(norm).filter(x => x.length >= 12);
      total++;
      const bad = parts.filter(part => !corpus.some(c => c.t.includes(part)));
      if (bad.length) { miss++; console.log(`MISS ${f}:${i + 1}  "${q}"`); }
    }
    // file links
    const lr = /`((?:\.\.\/[a-z-]+\/)?\d\d-[a-z0-9-]+\.md)`/g;
    while ((m = lr.exec(line))) {
      if (!fs.existsSync(path.join(kb, m[1]))) console.log(`BADLINK ${f}:${i + 1}  ${m[1]}`);
    }
  });
}
console.log(`\nfiles ${files.length}, words ${words}, quotes checked ${total}, not found ${miss}`);
