// Belege für Faktenaussagen (Urheber, Jahreszahlen, Notrufnummern). Jede Quelle mit Prüfdatum.
// Neue Faktenaussage → hier belegen. Methoden ohne Einzelurheber bekommen bewusst keine Quelle,
// sondern einen ehrlichen Hinweis (siehe NO_SINGLE_SOURCE).
export const CHECKED = '2026-10-08';

export const methodSources = {
  'gewaltfreie-kommunikation': [
    { text: 'Center for Nonviolent Communication: Our Founder, Dr. Marshall Rosenberg (1934–2015), Gründung des CNVC 1984', url: 'https://www.cnvc.org/about/founder' },
    { text: 'Marshall B. Rosenberg: Nonviolent Communication. A Language of Life. PuddleDancer Press' },
    { text: 'Marshall B. Rosenberg: Gewaltfreie Kommunikation. Eine Sprache des Lebens. Junfermann Verlag (mehrere Auflagen)', url: 'https://www.junfermann.de/titel/gewaltfreie-kommunikation/998' },
  ],
  'ich-botschaften': [
    { text: 'Thomas Gordon: Parent Effectiveness Training (P.E.T.), Buch 1970; deutsch: „Familienkonferenz“', url: 'https://en.wikipedia.org/wiki/Parent_Effectiveness_Training' },
    { text: 'Gordon Training International: Parent Effectiveness Training', url: 'https://www.gordontraining.com/parent-programs/parent-effectiveness-training-p-e-t/' },
  ],
  'aktives-zuhoeren': [
    { text: 'Carl R. Rogers, Richard E. Farson: Active Listening. Industrial Relations Center, University of Chicago, 1957', url: 'https://wholebeinginstitute.com/wp-content/uploads/Rogers_Farson_Active-Listening.pdf' },
  ],
  'drama-dreieck': [
    { text: 'Stephen B. Karpman: Fairy tales and script drama analysis. Transactional Analysis Bulletin 7 (26), 1968', url: 'https://karpmandramatriangle.com/' },
    { text: 'Acey Choy: The Winner\'s Triangle. Transactional Analysis Journal 20 (1), 1990' },
  ],
  'watzlawick-axiome': [
    { text: 'Paul Watzlawick, Janet H. Beavin, Don D. Jackson: Pragmatics of Human Communication. Norton, 1967; deutsch: „Menschliche Kommunikation. Formen, Störungen, Paradoxien“. Huber, 1969', url: 'https://de.wikipedia.org/wiki/Paul_Watzlawick' },
  ],
  'vier-ohren-modell': [
    { text: 'Friedemann Schulz von Thun: Miteinander reden 1 – Störungen und Klärungen. Rowohlt, 1981', url: 'https://www.schulz-von-thun.de/veroeffentlichungen/miteinander-reden' },
  ],
  'harvard-konzept': [
    { text: 'Roger Fisher, William Ury (ab der 2. Auflage mit Bruce Patton): Getting to Yes. Erstausgabe 1981; deutsch: „Das Harvard-Konzept“', url: 'https://en.wikipedia.org/wiki/Getting_to_Yes' },
  ],
  'eskalationsstufen-glasl': [
    { text: 'Friedrich Glasl: Konfliktmanagement. Ein Handbuch für Führung, Beratung und Mediation. Haupt Verlag (mehrere Auflagen)', url: 'https://haupt.ch/konfliktmanagement/2329783258083841' },
  ],
};

/** Methoden ohne einzelnen Urheber: gesammeltes Praxiswissen, keine Studienaussagen. */
export const NO_SINGLE_SOURCE = 'Diese Methode geht nicht auf eine einzelne Urheberin oder einen einzelnen Urheber zurück. Der Text fasst verbreitetes Praxiswissen aus Kommunikationstraining und Beratung zusammen und enthält bewusst keine Studien- oder Zahlenangaben.';

/** Offizielle Seiten der Hilfsangebote – Nummern und Erreichbarkeit dort geprüft. */
export const helplineSources = [
  { name: 'TelefonSeelsorge', detail: '0800 1110111, 0800 1110222, 116 123 – Tag und Nacht', url: 'https://www.telefonseelsorge.de/' },
  { name: 'Hilfetelefon „Gewalt gegen Frauen“', detail: '116 016 – 365 Tage im Jahr, rund um die Uhr', url: 'https://www.hilfetelefon.de/' },
  { name: 'Hilfetelefon „Gewalt an Männern“', detail: '0800 1239900 – Mo–Do 8–20 Uhr, Fr 8–15 Uhr', url: 'https://www.maennerhilfetelefon.de/' },
  { name: 'WEISSER RING Opfer-Telefon', detail: '116 006 – täglich 7–22 Uhr', url: 'https://weisser-ring.de/hilfe-fuer-opfer/opfer-telefon' },
  { name: 'Nummer gegen Kummer – Kinder- und Jugendtelefon', detail: '116 111 – Mo–Sa 14–20 Uhr (geprüft am 29. November 2026)', url: 'https://www.nummergegenkummer.de/' },
  { name: 'Nummer gegen Kummer – Elterntelefon', detail: '0800 111 0550 – Mo, Mi, Fr 9–17 Uhr, Di und Do 9–19 Uhr (geprüft am 29. November 2026)', url: 'https://www.nummergegenkummer.de/' },
  { name: 'TelefonSeelsorge Österreich', detail: '142 – rund um die Uhr (geprüft am 29. November 2026)', url: 'https://www.telefonseelsorge.at/' },
  { name: 'Rat auf Draht (Österreich)', detail: '147 – für Kinder und Jugendliche, rund um die Uhr (geprüft am 29. November 2026)', url: 'https://www.rataufdraht.at/' },
  { name: 'Die Dargebotene Hand (Schweiz)', detail: '143 – rund um die Uhr (geprüft am 29. November 2026)', url: 'https://www.143.ch/' },
  { name: '147.ch (Schweiz)', detail: '147 – für Kinder und Jugendliche, rund um die Uhr (geprüft am 29. November 2026)', url: 'https://www.147.ch/' },
];

// Belege für Themen-Artikel, die Definitionen oder Fakten nennen. Themen ohne Eintrag zeigen keinen Quellenblock
// (sie stützen sich auf die verlinkten Methoden). Geprüft am TOPIC_CHECKED.
export const TOPIC_CHECKED = '2026-11-29';
export const topicSources = {
  'mediation-einfach-erklaert': [
    { text: 'Mediationsgesetz (MediationsG), § 1 Begriffsbestimmungen – Mediation als vertrauliches und strukturiertes Verfahren, freiwillig und eigenverantwortlich', url: 'https://www.gesetze-im-internet.de/mediationsg/__1.html' },
  ],
  'konfliktarten': [
    { text: 'Friedrich Glasl: Konfliktmanagement. Ein Handbuch für Führung, Beratung und Mediation. Haupt Verlag (mehrere Auflagen) – heiße und kalte Konflikte', url: 'https://haupt.ch/konfliktmanagement/2329783258083841' },
    { text: 'Kenneth W. Thomas, Ralph H. Kilmann: Thomas-Kilmann Conflict Mode Instrument (1974) – fünf Konfliktstile' },
  ],
  'mobbing-am-arbeitsplatz': [
    { text: 'Wikipedia: Mobbing – Begriff, Merkmale und Abgrenzung', url: 'https://de.wikipedia.org/wiki/Mobbing' },
  ],
  'mental-load': [
    { text: 'Allison Daminger: The Cognitive Dimension of Household Labor. American Sociological Review 84 (4), 2019', url: 'https://doi.org/10.1177/0003122419859007' },
    { text: 'Friedrich-Ebert-Stiftung, Gender-Glossar: Mental Load', url: 'https://www.fes.de/wissen/gender-glossar/mental-load' },
    { text: 'Wikipedia: Mental Load – Begriff und Abgrenzung zur Care-Arbeit', url: 'https://de.wikipedia.org/wiki/Mental_Load' },
  ],
  'ghosting': [
    { text: 'Wikipedia: Ghosting (Beziehung) – Begriff und Verbreitung', url: 'https://de.wikipedia.org/wiki/Ghosting_(Beziehung)' },
  ],
};
