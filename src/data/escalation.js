// „Wenn das Gespräch nicht reicht“: nächste Schritte und Anlaufstellen je Lebensbereich.
// Erscheint auf Tool- und Ratgeber-Seiten nach dem Gesprächsplan. Regeln (PRODUCT.md):
// keine Rechtsauskunft – keine Paragrafen, Fristen, Beträge oder Ruhezeiten; nur Wege, wo man sich
// verlässlich informiert. Telefonnummern ausschließlich auf „Hilfe in Krisen“ (geprüfte Liste).
// Kategorien ohne Eintrag zeigen keinen Kasten.

export const escalation = {
  nachbarn: {
    intro: 'Wenn mehrere ruhige Gespräche nichts ändern, helfen dir diese Schritte, ohne dass der Streit eskaliert:',
    items: [
      'Lärmprotokoll führen: Datum, Uhrzeit, Dauer und Art der Störung festhalten – sachlich, ohne Wertungen. So kannst du später konkret statt pauschal argumentieren.',
      'Ruhezeiten: Was in eurem Haus gilt, steht meist in der Hausordnung oder im Mietvertrag. Allgemeine Informationen zu Nachbarschaftslärm bietet das Umweltbundesamt; verbindlich beraten dich Mietervereine.',
      'Hausverwaltung oder Vermieter:in einbeziehen, wenn ihr zur Miete wohnt: kurz und schriftlich schildern, was passiert ist und was du schon versucht hast.',
      'Schlichtung nutzen: In vielen Bundesländern gibt es Schiedspersonen, Schiedsämter oder Gütestellen, die Streit unter Nachbar:innen vermitteln, bevor es vor Gericht geht.',
      'Bei akuter, erheblicher Ruhestörung – etwa mitten in der Nacht – kannst du das Ordnungsamt oder die Polizei verständigen.',
      'Zu deinen Rechten beraten dich Mietervereine (für Mitglieder) oder eine Fachanwältin bzw. ein Fachanwalt für Miet- und Wohnungseigentumsrecht.',
    ],
    // Externe Quelle, geprüft 2026-12-31 (Seite erreichbar, Thema Nachbarschaftslärm)
    links: [{ text: 'Umweltbundesamt: Nachbarschaftslärm', url: 'https://www.umweltbundesamt.de/themen/laerm/nachbarschaftslaerm-laerm-von-anlagen/nachbarschaftslaerm' }],
  },
  vermieter: {
    intro: 'Wenn Nachfragen und ein freundliches Gespräch nicht reichen:',
    items: [
      'Schriftlich festhalten: Mängel, Absprachen und Fristen per Brief oder E-Mail mit Datum dokumentieren, bei Mängeln mit Fotos.',
      'Mieterverein: berät Mitglieder zu Mietfragen und kann bei Schreiben an Vermieter:innen helfen.',
      'Verbraucherzentralen bieten teils Beratung rund ums Wohnen an, etwa zu Nebenkosten oder Energie.',
      'Bei rechtlichen Fragen: Fachanwältin oder Fachanwalt für Miet- und Wohnungseigentumsrecht.',
    ],
  },
  mitbewohner: {
    intro: 'Wenn Absprachen in der WG immer wieder kippen:',
    items: [
      'Regeln schriftlich festhalten, zum Beispiel mit einer WG-Vereinbarung, die alle unterschreiben.',
      'Ein WG-Treffen mit fester Tagesordnung, bei dem jede Person ausreden darf – statt Zettel und Gruppenchat.',
      'Bei Fragen zu Mietvertrag, Untermiete oder Auszug: Hauptmieter:in bzw. Vermieter:in ansprechen und dich beim Mieterverein beraten lassen.',
    ],
  },
  chef: {
    intro: 'Wenn das Gespräch mit deiner Führungskraft nichts ändert:',
    items: [
      'Gesprächsnotiz: nach jedem Gespräch kurz per E-Mail zusammenfassen, was besprochen und vereinbart wurde.',
      'Betriebsrat oder Personalrat: berät vertraulich, kennt die betrieblichen Regeln und kann dich zu Gesprächen begleiten.',
      'Bei dauerhafter Überlastung zeigen viele Beschäftigte diese schriftlich an (Überlastungsanzeige). Lass dich vorher vom Betriebsrat oder deiner Gewerkschaft beraten.',
      'Gewerkschaft: berät Mitglieder zu Arbeitszeit, Vertrag und Konflikten mit Vorgesetzten.',
      'Bei rechtlichen Fragen: Fachanwältin oder Fachanwalt für Arbeitsrecht. Wenn dir die Situation gesundheitlich zusetzt: Hausärztin, Hausarzt oder Betriebsärzt:in.',
    ],
  },
  kollegen: {
    intro: 'Wenn das direkte Gespräch nichts ändert:',
    items: [
      'Vorfälle mit Datum notieren – sachlich und zeitnah. Das hilft dir, das Muster zu erkennen und es anderen nachvollziehbar zu machen.',
      'Führungskraft einbeziehen: mit zwei, drei konkreten Beispielen und einem klaren Wunsch, was sich ändern soll.',
      'Betriebsrat, Personalrat oder betriebliche Beschwerde- und Vertrauensstellen beraten vertraulich.',
      'Wenn sich Angriffe wiederholen und gezielt gegen dich richten, kann es Mobbing sein – dann helfen Dokumentation, Betriebsrat und Beratungsstellen.',
    ],
  },
  'ex-partner': {
    intro: 'Wenn ihr allein nicht weiterkommt – besonders, wenn Kinder betroffen sind:',
    items: [
      'Jugendämter beraten Eltern bei Trennung und Scheidung, etwa zu Umgang und Unterhalt.',
      'Familien- und Erziehungsberatungsstellen helfen, Absprachen für die Kinder zu finden.',
      'Familienmediation: eine neutrale Person begleitet euch zu einer Vereinbarung, die beide tragen.',
      'Bei rechtlichen Fragen: Fachanwältin oder Fachanwalt für Familienrecht. Bei Gewalt, Drohungen oder Stalking: Hilfe in Krisen.',
    ],
  },
  kinder: {
    intro: 'Wenn der Streit zu Hause dauerhaft festgefahren ist:',
    items: [
      'Erziehungs- und Familienberatungsstellen beraten Eltern und Jugendliche, meist kostenfrei und vertraulich.',
      'Schule einbeziehen, wenn es um Hausaufgaben, Leistung oder Konflikte im Klassenzimmer geht: Klassenlehrkraft oder Schulsozialarbeit.',
      'Ein Familienrat mit festen Regeln, bei dem alle zu Wort kommen, kann eingefahrene Muster lösen.',
    ],
  },
  eltern: {
    intro: 'Wenn die Gespräche mit deinen Eltern im Kreis laufen:',
    items: [
      'Familienberatungsstellen und Familienmediation unterstützen auch erwachsene Kinder und ihre Eltern.',
      'Bei Fragen zur Pflege: Pflegestützpunkte und die Pflegeberatung der Pflegekasse helfen, Aufgaben und Unterstützung zu organisieren.',
      'Eine Vertrauensperson oder ein Geschwister als Begleitung kann ein schwieriges Gespräch entlasten.',
    ],
  },
  geschwister: {
    intro: 'Wenn ihr unter Geschwistern nicht weiterkommt:',
    items: [
      'Familienmediation: eine neutrale Person moderiert, damit alle gehört werden.',
      'Bei Fragen zu Erbe und Nachlass: Notarin, Notar oder Fachanwältin bzw. Fachanwalt für Erbrecht.',
      'Bei Fragen zur Pflege der Eltern: Pflegestützpunkte und die Pflegeberatung der Pflegekasse.',
    ],
  },
  partner: {
    intro: 'Wenn ihr euch im Kreis dreht oder Gespräche immer wieder eskalieren:',
    items: [
      'Ehe-, Familien- und Lebensberatungsstellen bieten Paarberatung an, oft zu geringen Kosten.',
      'Paartherapie oder Paarberatung kann helfen, eingefahrene Muster gemeinsam zu verstehen.',
      'Bei Kontrolle, Drohungen oder Gewalt ist ein Gespräch nicht der richtige Weg – dann findest du Unterstützung unter Hilfe in Krisen.',
    ],
  },
  schwiegereltern: {
    intro: 'Wenn sich nichts ändert:',
    items: [
      'Klärt zuerst als Paar, was ihr wollt, und wer von euch das Gespräch mit den eigenen Eltern führt.',
      'Ehe-, Familien- und Lebensberatungsstellen unterstützen Paare auch bei Konflikten mit der Herkunftsfamilie.',
      'Familienmediation kann helfen, wenn mehrere Generationen eine gemeinsame Regel finden müssen.',
    ],
  },
};

export function getEscalation(categoryId) {
  return escalation[categoryId] || null;
}
