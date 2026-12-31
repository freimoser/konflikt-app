// Sichtbarer Titel mit Kontext für Konflikte (H1 der Tool-Seite, letzter Breadcrumb):
// Sehr kurze Titel („Hört nicht zu“) bekommen die Suchphrase aus seo-titles.js, geschlechtergerecht.
import { seoTitles } from './seo-titles.js';

const inclusive = (t) => t
  .replace(/^Partner /, 'Partner:in ').replace(/^Kollege /, 'Kolleg:in ')
  .replace(/^Freundin /, 'Freund:in ').replace(/^Freund /, 'Freund:in ');

// Titel ohne Subjekt („Mischen sich ständig ein“) sind außerhalb der Kategorieseite unverständlich.
// Hier steht der vollständige sichtbare Titel; validate-data prüft, dass keiner mit einem Verb beginnt.
const DISPLAY = {
  'partner/smartphone-staendig': 'Partner:in ist ständig am Handy',
  'chef/nicht-ernst-genommen': 'Chef:in nimmt mich nicht ernst',
  'chef/zu-viel-druck': 'Chef:in macht zu viel Druck',
  'chef/kein-feedback': 'Chef:in gibt kein Feedback',
  'chef/unfaire-behandlung': 'Chef:in behandelt mich unfair',
  'freunde/geliehenes-geld': 'Freund:in zahlt geliehenes Geld nicht zurück',
  'freunde/grenzen-nicht-respektiert': 'Freund:in respektiert meine Grenzen nicht',
  'freunde/fuehle-mich-ausgeschlossen': 'Aus der Freundesgruppe ausgeschlossen',
  'kollegen/redet-schlecht': 'Kolleg:in redet schlecht über mich',
  'kollegen/keine-zusammenarbeit': 'Kolleg:in verweigert die Zusammenarbeit',
  'kollegen/anerkennung-fehlt': 'Kolleg:in bekommt Anerkennung für meine Arbeit',
  'kollegen/aufgaben-unfair-verteilt': 'Aufgaben im Team sind unfair verteilt',
  'nachbarn/muell-und-geruch': 'Müll und Gerüche von Nachbarn stören',
  'nachbarn/haustiere-stoeren': 'Haustiere der Nachbarn stören',
  'eltern/mischt-sich-ein': 'Eltern mischen sich ständig ein',
  'eltern/versteht-mich-nicht': 'Eltern verstehen mich nicht',
  'eltern/ueberhoehte-erwartungen': 'Eltern haben überhöhte Erwartungen',
  'eltern/respektieren-grenzen-nicht': 'Eltern respektieren meine Grenzen nicht',
  'eltern/akzeptieren-partner-nicht': 'Eltern akzeptieren meine:n Partner:in nicht',
  'eltern/streit-um-pflege': 'Streit um die Pflege der Eltern',
  'geschwister/konkurrenz-und-vergleiche': 'Konkurrenz und Vergleiche unter Geschwistern',
  'geschwister/streit-bei-familienfesten': 'Streit mit Geschwistern bei Familienfesten',
  'geschwister/funkstille': 'Funkstille mit Bruder oder Schwester',
  'geschwister/geld-geliehen': 'Bruder oder Schwester leiht sich immer wieder Geld',
};

export function displayTitle(categoryId, conflict) {
  const fixed = DISPLAY[`${categoryId}/${conflict.slug}`];
  if (fixed) return fixed;
  const head = (seoTitles[`${categoryId}/${conflict.slug}`] || '').split(': ')[0];
  return conflict.title.length < 20 && head ? inclusive(head) : conflict.title;
}
