// Usage: node scripts/check-languages.mjs [--fix]
// Har language ke liye Google Input Tools ko ek test word bhejta hai.
// --fix lagane par jo language fail ho unme "enabled": false set ho jata hai.
import fs from 'node:fs';
const file = new URL('../src/data/languages.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const fix = process.argv.includes('--fix');
let bad = 0;
for (const [key, l] of Object.entries(data)) {
  const word = l.example.split(' ')[0];
  const url = `https://inputtools.google.com/request?text=${encodeURIComponent(word)}&itc=${l.itc}&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`;
  let ok = false, out = '';
  try {
    const r = await (await fetch(url)).json();
    out = r?.[1]?.[0]?.[1]?.[0] || '';
    ok = r[0] === 'SUCCESS' && out && out !== word;
  } catch (e) { out = String(e.message || e); }
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${key.padEnd(14)} ${l.itc.padEnd(16)} ${word} -> ${out}`);
  if (!ok) { bad++; if (fix) l.enabled = false; }
  await new Promise((r) => setTimeout(r, 250));
}
if (fix) { fs.writeFileSync(file, JSON.stringify(data, null, 2)); console.log('languages.json updated'); }
console.log(bad ? `${bad} language(s) failed` : 'All languages OK');
