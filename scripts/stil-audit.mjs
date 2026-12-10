// Stil-Audit über den gebauten Stand (dist/): zählt typische KI-Schreibmuster im Fließtext je Seite.
// Nur ein Bericht (kein Exit 1) – die Muster sind Hinweise, keine Fehler. Aufruf nach dem Build: `npm run audit:stil`.
// Optional: `npm run audit:stil -- /ratgeber/kinder/` filtert auf Pfade, `--zeigen` gibt die Fundstellen aus.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const show = args.includes('--zeigen');
const filter = args.find(a => a.startsWith('/'));

const PATTERNS = {
  // „nicht X, sondern Y“ / „nicht nur …, sondern auch“ – Kontrast, der oft nur Gewicht erzeugt
  kontrast: /\b(?:nicht|kein(?:e|en|er)?)\b[^.!?:;]{1,90}?,? sondern\b|\bEs geht nicht (?:darum|um)\b|\bDas (?:bedeutet|heißt) nicht\b/g,
  // Ankündigen statt sagen
  auftakt: /\b(?:Die gute Nachricht|Das Wichtigste|Entscheidend ist|Wichtig ist|Der Schlüssel|Im Kern|Genau deshalb|Genau das|Kurz gesagt(?!:)|Letztlich|Am Ende des Tages|Unterm Strich|Das Entscheidende)\b/g,
  // Aufgeblasene Wörter
  floskel: /\b(?:entscheidend(?:e[nrsm]?)?|essenziell(?:e[nrsm]?)?|maßgeblich(?:e[nrsm]?)?|ganzheitlich(?:e[nrsm]?)?|nachhaltig(?:e[nrsm]?)?|spielt eine (?:wichtige|zentrale|große) Rolle|wertvoll(?:e[nrsm]?)?)\b/g,
  // Schlusssatz, der nur bewertet: „Das ist kein Scheitern, sondern …“, „Das ist völlig normal.“
  schluss: /\bDas ist (?:kein Scheitern|völlig normal|menschlich|ein Zeichen von Stärke|kein Zeichen von Schwäche)\b/g,
};

const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f === 'index.html') files.push(p);
  }
})(path.resolve('dist'));

const rows = [];
for (const file of files) {
  const url = '/' + path.relative('dist', file).replace(/index\.html$/, '');
  if (filter && !url.startsWith(filter)) continue;
  const html = fs.readFileSync(file, 'utf8');
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0]
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
  const words = main.split(' ').length;
  if (words < 300) continue;
  const row = { url, words, striche: (main.match(/ – /g) || []).length };
  const hits = [];
  for (const [k, re] of Object.entries(PATTERNS)) {
    const m = main.match(re) || [];
    row[k] = m.length;
    if (show) for (const x of m) {
      const i = main.indexOf(x);
      hits.push(`    [${k}] …${main.slice(Math.max(0, i - 50), i + x.length + 40)}…`);
    }
  }
  row.proTausend = +(((row.striche + row.kontrast * 2 + row.auftakt * 2 + row.floskel + row.schluss * 2) / words) * 1000).toFixed(1);
  row.hits = hits;
  rows.push(row);
}

rows.sort((a, b) => b.proTausend - a.proTausend);
console.log('Wert = (Gedankenstriche + 2×Kontrast + 2×Auftakt + Floskeln + 2×Schluss) je 1.000 Wörter\n');
console.log('Wert  Wörter  –   Kontr Auft Flosk Schl  Seite');
for (const r of rows.slice(0, filter ? rows.length : 40)) {
  console.log(`${String(r.proTausend).padEnd(5)} ${String(r.words).padEnd(7)} ${String(r.striche).padEnd(3)} ${String(r.kontrast).padEnd(5)} ${String(r.auftakt).padEnd(4)} ${String(r.floskel).padEnd(5)} ${String(r.schluss).padEnd(4)}  ${r.url}`);
  if (show) console.log(r.hits.join('\n'));
}
const avg = rows.reduce((s, r) => s + r.proTausend, 0) / (rows.length || 1);
console.log(`\n${rows.length} Seiten, Durchschnitt ${avg.toFixed(1)} je 1.000 Wörter.`);
