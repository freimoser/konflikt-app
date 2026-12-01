// Änderungsdatum je Konfliktseite – eine Quelle für Sitemap (lastmod), sichtbares „Stand“/„Aktualisiert am“
// und JSON-LD dateModified. Nur echte inhaltliche Überarbeitungen zählen, keine Layout-, Titel- oder Schema-Änderungen.
import { getEscalation } from './escalation.js';

export const FIRST_RELEASE = '2026-08-03';

// 2026-11-29: Tool-Seiten bekamen den neuen Abschnitt „Wenn das Gespräch nicht reicht“ (Anlaufstellen je Bereich;
// nicht für Kategorien ohne Eintrag). Ratgeber bekamen eigene Zwischenüberschriften, die fachliche Grundlage
// und – wo vorhanden – dieselben Anlaufstellen.
const REVISIONS = {
  tool: (cat) => (getEscalation(cat) ? '2026-11-29' : null),
  ratgeber: () => '2026-11-29',
};

const latest = (...dates) => dates.filter(Boolean).sort().at(-1);

export const conflictPublished = (c) => c.published || FIRST_RELEASE;

/** kind: 'tool' (/konflikt/…) oder 'ratgeber' (/ratgeber/…); cat: Kategorie-ID */
export const conflictUpdated = (c, kind, cat = c.category) => latest(c.updated, conflictPublished(c), REVISIONS[kind](cat));
