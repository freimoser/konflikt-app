// Eigene Open-Graph-Bilder je Inhaltsseite (1200×630, beim Build erzeugt von src/pages/og/[...slug].png.ts).
// Liefert für jeden Seitenpfad Titel und Kennzeichnung; BaseLayout nutzt ogImagePath() als Standard-Vorschaubild.
import { categories } from './categories/index.js';
import { methods } from './methods/index.js';
import { topics } from './topics/index.js';
import { vorlagen } from './vorlagen.js';
import { getQuickAnswer } from './quick-answers/index.js';
import { displayTitle } from './display-title.js';

const STATIC = [
  { path: '/', title: 'Vom Konflikt zum klaren Gespräch', kicker: 'Konfliktlotse' },
  { path: '/konflikt/', title: 'Alle Konflikte mit Gesprächsplan', kicker: 'Gesprächspläne' },
  { path: '/ratgeber/', title: 'Ratgeber: Warum Konflikte entstehen und was hilft', kicker: 'Ratgeber' },
  { path: '/methoden/', title: 'Methoden der Konfliktlösung', kicker: 'Methoden' },
  { path: '/themen/', title: 'Themen-Ratgeber rund um Streit und Versöhnung', kicker: 'Themen' },
  { path: '/glossar/', title: 'Glossar: Konflikt & Kommunikation von A bis Z', kicker: 'Glossar' },
  { path: '/vorlagen/', title: 'Vorlagen für Konfliktgespräche zum Ausdrucken', kicker: 'Vorlagen' },
  { path: '/spiel/', title: 'Schwierige Gespräche spielerisch üben', kicker: 'Üben' },
  { path: '/spiel/gespraechstrainer/', title: 'Gesprächs-Trainer: Was antwortest du?', kicker: 'Üben' },
  { path: '/spiel/eskalations-check/', title: 'Eskalations-Check: Wie verfahren ist dein Konflikt?', kicker: 'Selbsttest' },
  { path: '/spiel/konflikttyp/', title: 'Konflikttyp-Test: Wie streitest du?', kicker: 'Selbsttest' },
  { path: '/spiel/ich-botschaft/', title: 'Ich-Botschaft-Baukasten: Satz für Satz formulieren', kicker: 'Üben' },
  { path: '/hilfe-in-krisen/', title: 'Hilfe in Krisen', kicker: 'Notruf und Beratung' },
  { path: '/ueber-uns/', title: 'Über Konfliktlotse', kicker: 'Über uns' },
];

let cache;
export function ogPages() {
  if (cache) return cache;
  const pages = [...STATIC];
  for (const cat of categories) {
    const with_ = cat.nameDative || cat.name;
    pages.push({ path: `/konflikt/${cat.id}/`, title: `Konflikte mit ${with_}`, kicker: 'Gesprächspläne' });
    pages.push({ path: `/ratgeber/${cat.id}/`, title: `Konflikte mit ${with_} verstehen`, kicker: 'Ratgeber' });
    for (const con of cat.conflicts) {
      pages.push({ path: `/konflikt/${cat.id}/${con.slug}/`, title: displayTitle(cat.id, con), kicker: `Gesprächsplan · ${cat.name}` });
      const q = getQuickAnswer(cat.id, con.slug);
      const art = con.article?.title || q?.ratgeberTitle || con.title;
      pages.push({ path: `/ratgeber/${cat.id}/${con.slug}/`, title: art.split(': ')[0], kicker: `Ratgeber · ${cat.name}` });
    }
  }
  for (const m of methods) pages.push({ path: `/methoden/${m.slug}/`, title: m.h1.split(': ')[0], kicker: 'Methode' });
  for (const t of topics) pages.push({ path: `/themen/${t.slug}/`, title: t.h1.split(': ')[0], kicker: t.kicker || 'Thema' });
  for (const v of vorlagen) pages.push({ path: `/vorlagen/${v.slug}/`, title: v.title, kicker: 'Vorlage zum Ausdrucken' });
  cache = pages;
  return pages;
}

/** Dateiname des Bildes zu einem Seitenpfad: '/konflikt/chef/' → 'konflikt/chef', '/' → 'start'. */
export const ogSlug = (path) => path.replace(/^\/|\/$/g, '') || 'start';

/** Pfad des eigenen Vorschaubildes oder null, wenn es für diese Seite keins gibt. */
export function ogImagePath(pathname) {
  const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return ogPages().some(x => x.path === p) ? `/og/${ogSlug(p)}.png` : null;
}
