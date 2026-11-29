// Eigene Zwischenüberschriften für einzelne Ratgeber (/ratgeber/<bereich>/<thema>/), damit nicht alle Artikel
// dieselben sieben H2 tragen (Vorlagen-Eindruck, „Scaled Content“-Risiko). Schlüssel: 'bereich/thema'.
// Felder (alle optional, sonst Standard): situation, causes, mistakes, strategy, examples, help, faq.
// Regeln: als echte Frage oder konkrete Aussage zum Thema, ≤ 70 Zeichen, nichts versprechen, was der Abschnitt nicht hält.
import h_partner from './ratgeber-headings/partner.js';
import h_chef from './ratgeber-headings/chef.js';
import h_freunde from './ratgeber-headings/freunde.js';
import h_kollegen from './ratgeber-headings/kollegen.js';
import h_nachbarn from './ratgeber-headings/nachbarn.js';
import h_eltern from './ratgeber-headings/eltern.js';
import h_geschwister from './ratgeber-headings/geschwister.js';
import h_mitbewohner from './ratgeber-headings/mitbewohner.js';
import h_schwiegereltern from './ratgeber-headings/schwiegereltern.js';
import h_ex_partner from './ratgeber-headings/ex-partner.js';
import h_kinder from './ratgeber-headings/kinder.js';
import h_vermieter from './ratgeber-headings/vermieter.js';

// Zusätzliche Einträge je Bereich (ratgeber-headings/<bereich>.js); bei doppeltem Schlüssel gilt der Eintrag in dieser Datei.
const extra = Object.assign({}, h_partner, h_chef, h_freunde, h_kollegen, h_nachbarn, h_eltern, h_geschwister, h_mitbewohner, h_schwiegereltern, h_ex_partner, h_kinder, h_vermieter);

export const ratgeberHeadingsBase = {
  'nachbarn/zu-laut': {
    situation: 'Wie Lärm von nebenan zur Dauerbelastung wird',
    causes: 'Woher Lärmstreit unter Nachbar:innen kommt',
    mistakes: 'Was den Lärmstreit unnötig verschärft',
    strategy: 'So sprichst du laute Nachbar:innen ruhig und konkret an',
    examples: 'Was du bei lauter Musik und bei Abwehr sagen kannst',
    help: 'Hausverwaltung, Mediation, Notruf: Wenn Reden nicht reicht',
  },
  'chef/mikromanagement': {
    situation: 'Woran du Mikromanagement erkennst',
    causes: 'Was hinter dem Kontrollbedürfnis der Führungskraft steckt',
    mistakes: 'Trotz, Vorwürfe, Resignation: Was die Kontrolle verstärkt',
    strategy: 'Mehr Freiraum gewinnen: proaktiv informieren, dann verhandeln',
    examples: 'So reagierst du auf Korrekturschleifen und Statusfragen',
    help: 'Wann Überwachung ein Fall für den Betriebsrat ist',
  },
  'freunde/einseitige-freundschaft': {
    situation: 'Wenn immer nur du dich meldest: Formen der Einseitigkeit',
    causes: 'Wie Freundschaften in eine Schieflage geraten',
    mistakes: 'Typische Fehler, die die Schieflage verfestigen',
    strategy: 'Wie du Einseitigkeit in der Freundschaft ansprichst',
    examples: 'Gegenseitigkeit einfordern: zwei Alltagssituationen',
    help: 'Wann weniger Nähe die gesündere Wahl ist',
  },
  'kinder/geschwisterstreit': {
    situation: 'Wie sich Geschwisterstreit mit dem Alter verändert',
    causes: 'Warum Geschwister so oft aneinandergeraten',
    mistakes: 'Was Eltern beim Schlichten oft falsch machen',
    strategy: 'Wann Eltern eingreifen sollten und wie sie fair schlichten',
    examples: 'Wie Familien den Dauerstreit entschärft haben',
    help: 'Erziehungsberatung, Jugendamt, Kinderschutz: Hilfe von außen',
  },
  'vermieter/schimmel': {
    situation: 'Schimmel gemeldet, Lüftungsvorwurf zurück: der typische Ablauf',
    causes: 'Warum der Streit um Schimmel so schnell persönlich wird',
    mistakes: 'Schuldfrage, Überstreichen, Drohungen: Was die Klärung blockiert',
    strategy: 'Dokumentieren, schriftlich melden, Ortstermin vorschlagen',
    examples: 'Drei Schimmelfälle und wie Mieter:innen reagiert haben',
    help: 'Wer bei Schimmel rechtlich und fachlich weiterhilft',
  },
  'mitbewohner/putzplan-ignoriert': {
    situation: 'Wie ein Putzplan in der WG schleichend kippt',
    causes: 'Warum sich nicht alle an den Putzplan halten',
    mistakes: 'Woran Gespräche über den Putzplan häufig scheitern',
    strategy: 'So erarbeitet ihr gemeinsam einen fairen Putzplan',
    examples: 'Wie drei WGs den Haushaltsstreit angegangen sind',
    help: 'Wenn es um mehr als den Abwasch geht: Hilfe und Beratung',
  },
  'nachbarn/haustiere-stoeren': {
    situation: 'Bellen, Geruch, Begegnungen: Wo Haustiere Nachbar:innen stören',
    causes: 'Warum Halter:innen die Störung oft anders erleben',
    mistakes: 'Pauschale Urteile und andere Fehler im Haustierstreit',
    strategy: 'Wie du Tierhalter:innen konkret und fair ansprichst',
    examples: 'Formulierungen für Hausflur und Bellen in Abwesenheit',
    help: 'Wenn Gespräche nicht weiterführen: Mediation und Abstand',
  },
  'chef/nicht-ernst-genommen': {
    situation: 'Woran du merkst, dass deine Führungskraft dich übergeht',
    causes: 'Bias, Weichmacher, Überlastung: Warum Stimmen untergehen',
    mistakes: 'Rückzug, Machtkampf, Selbstzweifel: Was dir schadet',
    strategy: 'Wie du dir unter vier Augen und im Meeting Gehör verschaffst',
    examples: 'Was du sagst, wenn du unterbrochen oder abgewiesen wirst',
    help: 'Wer dir hilft, wenn Gespräche nichts ändern',
  },
  'partner/eifersucht': {
    situation: 'Wie sich Eifersucht in Beziehungen zeigt',
    causes: 'Woher kommt Eifersucht in der Beziehung?',
    mistakes: 'Kontrolle, Beschämung, Provokation: Was Vertrauen zerstört',
    strategy: 'Wie ihr über Eifersucht sprecht, ohne zu kontrollieren',
    examples: 'Sätze für Unsicherheit und für die Grenze beim Handy',
    help: 'Wann aus Eifersucht Kontrolle wird und Hilfe nötig ist',
  },
  'kollegen/redet-schlecht': {
    situation: 'Flurfunk über dich: Wie sich das im Büro zeigt',
    causes: 'Warum Kolleg:innen hinter dem Rücken reden',
    mistakes: 'Was du bei Gerüchten über dich besser nicht tust',
    strategy: 'So sprichst du Gerede direkt an, ohne anzuklagen',
    examples: 'Was du der Kollegin und dem Team sagen kannst',
    help: 'Wann aus Flurfunk mehr wird und wer dich unterstützt',
  },
  'vermieter/nebenkostenabrechnung': {
    situation: 'Hohe Nachzahlung, unklare Posten: Warum das verunsichert',
    causes: 'Was Nebenkostenabrechnungen so schwer durchschaubar macht',
    mistakes: 'Fehler, die das Gespräch über die Abrechnung erschweren',
    strategy: 'So gehst du die Abrechnung durch und fragst nach Belegen',
    examples: 'Nachzahlung, falscher Posten, Tabellenchaos: drei Fälle',
    help: 'Wer dir bei Fragen zur Abrechnung weiterhilft',
  },
  'vermieter/kaution-zurueck': {
    situation: 'Funkstille oder Abzüge: Wenn die Kaution nicht zurückkommt',
    causes: 'Liegen geblieben oder strittig: Gründe für die Verzögerung',
    mistakes: 'Schweigen, Drohen, vorschnell zustimmen: häufige Fehler',
    strategy: 'So fragst du mit Unterlagen schriftlich nach der Kaution',
    examples: 'Wie Jana, Tobias und Aylin nachgehakt haben',
    help: 'Wo du dich zur Kaution beraten lassen kannst',
  },
  'geschwister/streit-ums-erbe': {
    situation: 'Wie Erbstreit unter Geschwistern meist beginnt',
    causes: 'Beim Erben geht es selten nur ums Geld',
    mistakes: 'Was Erbstreit unter Geschwistern verschärft',
    strategy: 'Tempo drosseln, Themen trennen, Einsatz anerkennen',
    examples: 'Elternhaus, Pflegezeit, Schmuck: drei Geschwistergeschichten',
    help: 'Notariat, Mediation, Trauergruppen: Wer euch unterstützt',
  },
  'kinder/ausgehzeiten': {
    situation: 'Samstagnacht, das Kind ist noch nicht da: ein typisches Muster',
    causes: 'Warum Ausgehzeiten in der Pubertät so umkämpft sind',
    mistakes: 'Strafpredigt an der Haustür und andere typische Fehler',
    strategy: 'Wie ihr Ausgehzeiten gemeinsam aushandelt',
    examples: 'Abholen, kurze Nachricht, klare Regel: drei Familienbeispiele',
    help: 'Wann es um mehr als die Uhrzeit geht',
  },
  'partner/smartphone-staendig': {
    situation: 'Im selben Raum, aber nicht beieinander: das Handy-Problem',
    causes: 'Was hinter dem ständigen Blick aufs Handy steckt',
    mistakes: 'Sucht-Vorwurf, Kontrolle, Handyverbot: Was nicht hilft',
    strategy: 'Handyfreie Inseln vereinbaren statt ständig ermahnen',
    examples: 'Formulierungen für Abendessen und berufliche Erreichbarkeit',
    help: 'Wann Paarberatung hilft und wo Kontrolle beginnt',
  },
};

export const DEFAULT_HEADINGS = {
  situation: 'Die Situation',
  causes: 'Warum passiert das? (Ursachen & Dynamiken)',
  mistakes: 'Häufige Fehler',
  strategy: 'Langfristige Lösungsstrategie',
  examples: 'Beispiele & Perspektiven',
  help: 'Wann Abstand oder Hilfe sinnvoll ist',
  faq: 'Häufige Fragen (FAQ)',
};

export const ratgeberHeadings = { ...extra, ...ratgeberHeadingsBase };

export function getRatgeberHeadings(categoryId, slug) {
  return { ...DEFAULT_HEADINGS, ...(ratgeberHeadings[`${categoryId}/${slug}`] || {}) };
}
