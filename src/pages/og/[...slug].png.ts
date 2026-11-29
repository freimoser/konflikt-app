// Eigene Open-Graph-Bilder (1200×630) je Inhaltsseite, beim Build aus src/data/og-pages.js erzeugt.
// Gleiches Markenbild wie public/og/konfliktlotse.png, aber mit Seitentitel – für Vorschauen in Suche,
// KI-Antworten und sozialen Netzen. Systemschrift (in CI: DejaVu Sans), keine externen Fonts.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { ogPages, ogSlug } from '../../data/og-pages.js';

export function getStaticPaths() {
  return ogPages().map(p => ({ params: { slug: ogSlug(p.path) }, props: p }));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > max && line) { lines.push(line); line = word; }
    else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

export const GET: APIRoute = async ({ props }) => {
  const { title, kicker } = props as { title: string; kicker: string };
  let size = 68, max = 26, lines = wrap(title, max);
  if (lines.length > 3) { size = 56; max = 32; lines = wrap(title, max); }
  if (lines.length > 4) { lines = lines.slice(0, 4); lines[3] = lines[3].replace(/\s*\S*$/, ' …'); }
  const lh = Math.round(size * 1.18);
  const top = 300 - ((lines.length - 1) * lh) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#1B4332"/>
  <circle cx="1080" cy="90" r="240" fill="#2D6A4F"/>
  <circle cx="1150" cy="590" r="170" fill="#40916C" opacity="0.5"/>
  <g font-family="Helvetica, Arial, 'DejaVu Sans', sans-serif" fill="#FFFFFF">
    <text x="90" y="120" font-size="34" font-weight="700" fill="#F4A261">${esc(kicker.toUpperCase())}</text>
    ${lines.map((l, i) => `<text x="90" y="${Math.round(top + i * lh)}" font-size="${size}" font-weight="700">${esc(l)}</text>`).join('\n    ')}
    <text x="90" y="560" font-size="30" fill="#D8F3DC">konfliktlotse.app · konkrete Worte für schwierige Gespräche</text>
  </g>
  <rect x="90" y="500" width="200" height="8" rx="4" fill="#F4A261"/>
</svg>`;
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
