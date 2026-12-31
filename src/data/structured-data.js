// Bausteine für JSON-LD, die mehrere Seiten teilen. Seiten geben das Ergebnis per `jsonLd` an BaseLayout.
import { OPERATOR, PERSON_ID } from '../config/site';

const SITE = 'https://konfliktlotse.app';
export const ORGANIZATION_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const GLOSSARY_ID = `${SITE}/glossar/#begriffe`;
/** Verweis auf die Website-Entität (Startseite definiert sie vollständig). */
/* Mit Typ, Name und URL, damit der Knoten auch auf Seiten auflösbar ist, die die Website nicht selbst definieren. */
export const websiteRef = { '@type': 'WebSite', '@id': WEBSITE_ID, name: 'Konfliktlotse', url: `${SITE}/` };

/** Herausgeber-Entität (Startseite). Logo ≥ 112 px, wie von Google verlangt. */
export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Konfliktlotse',
  alternateName: 'konfliktlotse.app',
  description: 'Deutschsprachige Ratgeber-Website für Alltagskonflikte: Gesprächspläne, Formulierungen und Methoden für Streit mit Partner:in, Familie, Nachbarn, WG und im Job.',
  disambiguatingDescription: 'Private Ratgeber-Website. Nicht zu verwechseln mit Konfliktlotsen an Schulen, also Schüler:innen, die als Streitschlichter:innen ausgebildet sind.',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/logo-512.png`, width: 512, height: 512 },
  email: OPERATOR.email,
  founder: { '@type': 'Person', '@id': PERSON_ID, name: OPERATOR.name, url: `${SITE}/ueber-uns/` },
};

/** Übersichtsseite als Liste ihrer Einträge. `items`: [{ name, path }] mit Pfad ab Domain-Root. */
export function itemList(name, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE}${it.path}`,
      name: it.name,
    })),
  };
}

/** Interaktives Werkzeug im Browser (Tests, Übungen). */
export function webApplication(name, path, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Browser',
    inLanguage: 'de-DE',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    url: `${SITE}${path}`,
    description,
    publisher,
    isPartOf: websiteRef,
  };
}

/** Herausgeber in Artikeln und Seiten: verweist per `@id` auf dieselbe Organisation wie die Startseite. */
export const publisher = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Konfliktlotse',
  url: `${SITE}/`,
  logo: organization.logo,
};
