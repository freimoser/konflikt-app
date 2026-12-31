# Durchlauf-Log

Loop-Vorgabe: mindestens 7, maximal 10 Durchläufe, Rhythmus ca. 15 Minuten (Cron `7,22,37,52 * * * *`,
Session-Job). Jeder Durchlauf trägt sich hier mit fortlaufender Nummer ein. **Nach Durchlauf 10
den Cron-Job beenden.** Nicht committen/pushen (Hermes deployt).

---

## Durchlauf 1 – 2026-09-30
**Fokus:** Fundament – Projekt verstehen, Qualitätssicherung, fehlende Pflicht-Konflikte, Startseiten-SEO.

**Erledigt**
- Repo `freimoser/konflikt-app` geklont, Abhängigkeiten installiert, `npm audit fix` → 0 Schwachstellen.
- `scripts/check-links.mjs` + npm-Skripte `check` und `verify`: prüft interne Links, Canonicals
  (ohne Query), Meta-Description-Länge, Anzahl H1, Sitemap-Ziele.
- Bugfix Tool-Seite: `?mode=one-party|two-party` wird bei Direktaufruf ausgewertet, Zurück-Taste
  funktioniert (`pushState` + `popstate`), `prefers-reduced-motion` beim Scrollen beachtet.
- `BaseLayout`: Prop `fullTitle`, `og:locale`, `og:site_name`, Twitter-Tags korrekt als `name=`.
- Startseite: Titel „Konflikte lösen mit konkreten Worten | Konfliktlotse“, WebSite- + FAQPage-JSON-LD,
  Vertrauenszeile, „Häufige Konflikte“ (8 Direktlinks), Erklärtext, sichtbare FAQ (identisch mit JSON-LD).
- 7 neue Konflikte als Einzeldateien unter `src/data/conflicts/`:
  eltern/ueberhoehte-erwartungen, eltern/kritisieren-staendig, eltern/respektieren-grenzen-nicht,
  eltern/akzeptieren-partner-nicht, eltern/streit-um-pflege, nachbarn/grundstuecksgrenzen,
  nachbarn/beschwert-sich-staendig (je Tool + Ratgeber, Artikel ca. 1.100–1.400 Wörter).
- `getRelatedConflicts()` mit Rückverlinkung → 0 verwaiste Konflikte.
- Ratgeber: `datePublished`/`dateModified`/`inLanguage`/`mainEntityOfPage` im Article-JSON-LD,
  sichtbares „Aktualisiert am“.
- Doku-Ordner `docs/loop/` angelegt (README, STRATEGIE, IDEEN, CONTENT-LEITFADEN, SPIEL, LOG).

**Kennzahlen nach DL 1:** 43 Konflikte (Partner 9, Chef 7, Freunde 7, Kollegen 7, Nachbarn 6, Eltern 7),
105 HTML-Seiten, ~2.300 interne Links, Linkprüfer grün, Build grün, 0 Audit-Findings.

**Offen / Empfehlung für DL 2**
1. AdSense-Fundament: Über uns, Kontakt, Datenschutz-Ausbau, env-gesteuerte AdSense-Infrastruktur,
   OG-Bild (siehe `IDEEN.md` P1).
2. Danach Content-Schub: Methoden-Silo starten (größter SEO-Hebel, Evergreen).

**Hinweise**
- Die in `README.md` genannte Zahl „über 30 Konflikte“ ist veraltet → bei Gelegenheit aktualisieren.
- Die Hero-Überschrift wurde auf das Markenversprechen „Vom Konflikt zum klaren Gespräch“ umgestellt.

---

## Durchlauf 2 – 2026-09-30
**Fokus:** AdSense-Fundament (Vertrauen, Recht, Technik) + Start Methoden-Silo.

**Erledigt**
- **Methoden-Silo** `/methoden/` + `/methoden/<slug>/` (8 Evergreen-Artikel à ca. 1.400–1.700 Wörter):
  Ich-Botschaften, Aktives Zuhören, Gewaltfreie Kommunikation, Grenzen setzen, Deeskalation,
  Richtig entschuldigen, Harvard-Konzept, Eskalationsstufen nach Glasl. Daten: `src/data/methods/`,
  Format: `docs/loop/METHODEN-FORMAT.md`. Seiten mit Inhaltsverzeichnis, Vorher/Nachher-Beispiel,
  Grenzen-Box (Krise), „Direkt ausprobieren“-Links zu Konflikten, FAQ (+ FAQPage-JSON-LD), Article-JSON-LD.
- Methoden ↔ Konflikte verknüpft: `MethodLinks.astro` auf Tool- und Ratgeberseiten
  (`getMethodsForConflict`, Fallback auf Basismethoden).
- **AdSense-Infrastruktur, per Umgebungsvariable schaltbar** (ohne Variable komplett werbefrei):
  `src/config/site.ts` (ADS_ENABLED, AD_SLOTS, OPERATOR), `AdSlot.astro` (gekennzeichnet „Anzeige“,
  280 px reserviert), `src/pages/[adsfile].txt.ts` → `/ads.txt` nur bei gesetzter Kennung,
  AdSense-Script im Layout nur wenn aktiv und Seite nicht `noAds`/`noindex`.
  `.env.example` + `deploy.yml` reicht Repository-Variablen durch und führt die Linkprüfung aus.
  Werbefrei: Krisenhilfe, Impressum, Datenschutz, Kontakt, 404, Konflikte mit `adsSensitive: true` (Eifersucht).
  Mit Dummy-Kennung getestet: Gating funktioniert wie beschrieben.
- **Datenschutz** neu: Verantwortlicher, Hosting GitHub (ohne unbelegte Behauptungen zur Übermittlungsgrundlage),
  Feedback-Mail, AdSense-/Einwilligungsabschnitt **nur bei aktivierter Werbung**, Betroffenenrechte, BayLDA.
- **Impressum** ausgebaut (§ 18 Abs. 2 MStV, Haftung, Urheberrecht, Verbraucherstreitbeilegung).
- Neue Seiten **Über uns** (Grundsätze, Entstehung der Inhalte inkl. KI-Transparenz) und **Kontakt**.
- Navigation um „Methoden“ ergänzt, Footer um Methoden/Über uns/Kontakt; mobiler Header korrigiert
  (Logo klebte an Navigation). Globale `:focus-visible`-Styles und `prefers-reduced-motion`.
- **OG-Bild** `public/og/konfliktlotse.png` (Skript `scripts/generate-og.mjs`) als Standard, `og:type=article` bei Artikeln.
- **Bugfix Krisenhinweis**: Der Sicherheitsabsatz wurde bisher in den Satz „Besonders bei Themen wie … gilt:“
  eingesetzt (kaputte Sätze auf jeder Konfliktseite). Jetzt eigene Box „Ist das noch ein Alltagskonflikt?“.
- Tool-Seiten-Titel jetzt „<Kategorie>: <Konflikt> – was sage ich jetzt?“ (optional überschreibbar per `seoTitle`).
- Ratgeber: zweiter CTA zum Gesprächsplan am Artikelende.

**Kennzahlen nach DL 2:** 43 Konflikte, 8 Methoden, 116 HTML-Seiten (inkl. 404), 3.286 interne Links,
Linkprüfer ohne Fehler und ohne Warnungen, 0 Audit-Findings.

**Offen / Empfehlung für DL 3**
1. Content-Schub neue Kategorien: Geschwister + Mitbewohner:in/WG (je 6) – parallel per Agenten.
2. Erstes Spiel-Feature: **Gesprächs-Trainer** (siehe `SPIEL.md`) – Datenbasis `one_party.reactions`.
3. Kategorie-Grid auf Start/`/konflikt/` für > 6 Kategorien prüfen.

**Für den Betreiber (manuell, außerhalb des Codes)**
- AdSense-Konto anlegen, Website hinzufügen. Dann in GitHub → Settings → Secrets and variables → Actions →
  **Variables** `PUBLIC_ADSENSE_CLIENT` (ca-pub-…) setzen; nach Freigabe Anzeigenblöcke anlegen und deren IDs als
  `PUBLIC_ADSENSE_SLOT_IN_ARTICLE`, `PUBLIC_ADSENSE_SLOT_AFTER_TOOL` setzen.
- Im AdSense-Konto unter „Datenschutz & Mitteilungen“ die Google-CMP (EWR/UK-Einwilligung) aktivieren –
  ohne zertifizierte CMP keine personalisierten Anzeigen im EWR.
- Google Search Console für konfliktlotse.app verifizieren (DNS) und Sitemap einreichen.

---

## Durchlauf 3 – 2026-09-30
**Fokus:** Reichweite durch neue Kategorien + erstes echtes Spiel-Feature.

**Erledigt**
- **2 neue Kategorien mit je 6 Konflikten** (Tool + Ratgeber, Artikel ca. 1.250–1.360 Wörter):
  - Geschwister (`geschwister`): bevorzugung, konkurrenz-und-vergleiche, streit-bei-familienfesten,
    funkstille, geld-geliehen, streit-ums-erbe
  - Mitbewohner:in (`mitbewohner`): putzplan-ignoriert, isst-meine-sachen, laerm-in-der-wg,
    partner-wohnt-mit, nebenkosten-und-einkauf, auszug-und-kuendigung
  Kategorie-Dateien `src/data/categories/geschwister.js` und `mitbewohner.js` importieren Einzeldateien.
- **Gesprächs-Trainer** `/spiel/gespraechstrainer/` + Hub `/spiel/`: 18 Szenarien (je 3 pro Ursprungs-
  Kategorie), 3 Antworttypen (klar/eskalierend/ausweichend) mit Feedback und Prinzip, Filter nach Bereich,
  Punktestand, Ergebnis-Screen. Funktioniert ohne JS (`<details>`), nichts wird gespeichert.
  Einstieg per `#<szenario-id>`. Daten: `src/data/trainer.js`. Details: `SPIEL.md`.
- Konfliktseiten mit Trainer-Szenario zeigen „Üben vor dem Ernstfall“ mit Direktlink.
- Startseite: Teaser für Trainer + Methoden, Kategorie-Grid 4-spaltig ab 640 px (8 Kategorien).
  Navigation: „Üben“ (ab 520 px), Footer: „Gesprächs-Trainer“.
- Tool-Seite: lange Problembeschreibung zeigt 2 Sätze, Rest per „Weiterlesen“ (`<details>`).
- SEO-Titel für `/konflikt/` und `/ratgeber/` (vorher nur „Konflikte“/„Ratgeber“).
- **Neue Datenprüfung** `scripts/validate-data.mjs` (`npm run validate`, Teil von `npm run verify`):
  Pflichtfelder, gültige related-Ziele, doppelte Slugs, Notrufnummern-Whitelist, Methoden- und Trainer-Verweise.
  → Fand 5 **alte kaputte related-Verweise** (partner/chef → `eltern/erwartungen`, `kollegin/...`), korrigiert.
- 0 verwaiste Konflikte (auszug-und-kuendigung zusätzlich verlinkt).

**Kennzahlen nach DL 3:** 55 Konflikte in 8 Kategorien, 8 Methoden, 18 Trainer-Szenarien,
146 HTML-Seiten, 4.477 interne Links, Daten- und Linkprüfung grün, 0 Audit-Findings.
Inhaltsseiten mit Substanz: 55 × 2 + 8 Methoden + Trainer ≈ 119.

**Offen / Empfehlung für DL 4**
1. Weitere Kategorien: Schwiegereltern (6) + Ex-Partner:in/Co-Parenting (6) → ~67 Konflikte, ~145 Inhaltsseiten.
2. Trainer-Szenarien für Geschwister/WG (+6), Eskalations-Check (Glasl) als 2. Spiel.
3. Kategorie-Hubs `/konflikt/<kat>/` und `/ratgeber/<kat>/` mit Einleitungstext + FAQ anreichern.

---

## Durchlauf 4 – 2026-09-30
**Fokus:** Q4-Saison (Weihnachten = RPM-Spitze), zwei weitere Kategorien, zweites Spiel.

**Erledigt**
- **Neues Themen-Silo** `/themen/` + `/themen/<slug>/` (5 Leitartikel à ca. 1.700–1.900 Wörter):
  Streit an Weihnachten (saisonal, `season: 'weihnachten'`), Streit in der Beziehung,
  Konfliktgespräch am Arbeitsplatz, Nach dem Streit versöhnen, Streit schlichten.
  Daten `src/data/topics/`, Format `docs/loop/THEMEN-FORMAT.md`.
- **Refactoring:** `src/components/GuideArticle.astro` ist jetzt die gemeinsame Vorlage für Methoden und Themen
  (Kicker, Breadcrumb, Überschriften je Silo; bis zu 2 Anzeigenplätze bei langen Artikeln).
- **2 neue Kategorien, je 6 Konflikte:**
  - Schwiegereltern: schwiegermutter-kritisiert, mischen-sich-in-erziehung-ein, kommen-unangemeldet,
    partner-steht-nicht-hinter-mir, feiertage-aufteilen (Weihnachten!), mag-mich-nicht
  - Ex-Partner:in (`ex-partner`): jede-nachricht-eskaliert, streit-bei-der-uebergabe, redet-schlecht-vor-kindern,
    kosten-fuer-die-kinder, neue-partnerschaft, gemeinsame-freunde – mit besonders deutlicher Sicherheitsweiche
    (Gewalt/Stalking nach Trennung, keine Rechtsberatung zu Sorge-/Umgangsrecht/Unterhalt).
- **Eskalations-Check** `/spiel/eskalations-check/` (2. Spiel): 3 Sicherheitsfragen (jedes „Ja“ → „Sicherheit geht vor“
  + Krisenhilfe, unabhängig vom Rest) + 8 Aussagen mit Stufen nach Glasl → 4 Ergebnisbänder
  (Gesprächsbereit / Angespannt / Verhärtet / Hilfe von außen) mit passenden Links. Ohne JS: Legende zur
  Selbsteinordnung. Nichts wird gespeichert. Glasl-Methodenseite verlinkt den Check.
- Konfliktseiten zeigen passende Themen-Artikel („Mehr Hilfe zum Thema“) via `getTopicsForConflict`.
- Startseite: Saison-Banner „Streit an Weihnachten?“ (erscheint automatisch, solange ein Thema `season: 'weihnachten'` hat),
  Kategorie-Grid 5-spaltig ab 640 px (10 Kategorien). Footer: Themen, Eskalations-Check. Spiel-Hub: 3 Karten.
- `validate-data.mjs`: prüft jetzt auch Themen und **verwaiste Konflikte** (Fehler statt stiller Lücke).

**Lernerfahrung:** Kategorien erst in `categories/index.js` registrieren, wenn alle Konflikt-Dateien existieren –
sonst bricht der Slug-Befehl der parallel arbeitenden Agenten ab.

**Kennzahlen nach DL 4:** 67 Konflikte in 10 Kategorien, 8 Methoden, 5 Themen, 2 Spiele (18 Trainer-Szenarien),
181 HTML-Seiten, 5.976 interne Links, alle Prüfungen grün, 0 Audit-Findings.
Inhaltsseiten mit Substanz ≈ 67 × 2 + 8 + 5 + 2 = **149** → AdSense-Antragsschwelle (≈150) praktisch erreicht.

**Offen / Empfehlung für DL 5**
1. Trainer-Szenarien für Geschwister, WG, Schwiegereltern, Ex (+8–12), „5 zufällige Situationen“-Modus.
2. Kategorie-Hubs (`/konflikt/<kat>/`, `/ratgeber/<kat>/`) mit Einleitung + FAQ anreichern (dünnste Seiten der Site).
3. Weitere Saison-/Evergreen-Themen: „Streit im Urlaub“, „Silvester/Neujahr: Vorsätze & Konflikte“, „Mobbing am Arbeitsplatz – erste Schritte“.
4. Druckansicht „Gesprächsplan drucken“ (Linkmagnet, Verweildauer).

---

## Durchlauf 5 – 2026-09-30 (Start 22:5x, fortgesetzt 23:07)
**Fokus:** dünne Seiten aufwerten, Nutzerführung (Suche, Druck), mehr Themen und Trainer.

**Zwischenfall:** Alle 6 Agenten brachen zunächst mit **API-Sitzungslimit (HTTP 429)** ab. Nach dem Reset (23:00)
per `SendMessage` fortgesetzt – nichts war halb geschrieben. **Empfehlung:** pro Durchlauf höchstens 5–6 Agenten,
große Content-Batches auf mehrere Durchläufe verteilen.

**Erledigt**
- **Kategorie-Hubs aufgewertet** (20 Seiten): Texte in `src/data/hubs/<id>.js` (Format `docs/loop/HUB-FORMAT.md`),
  geladen über `src/data/hubs/index.js` (`import.meta.glob`, fehlende Dateien erlaubt).
  - Tool-Hub `/konflikt/<id>/`: Long-Tail-H1, eigene Meta, 2 Absätze Intro, „Drei Sofort-Tipps“, Link zum Ratgeber-Hub,
    **Breadcrumbs ergänzt** (fehlten bisher – CHALLENGE-Pflicht).
  - Ratgeber-Hub `/ratgeber/<id>/`: eigene H1/Meta, 3 Absätze Intro, 4 FAQ + FAQPage-JSON-LD, Link zum Tool-Hub.
- **5 neue Themen** (je ca. 1.500–2.000 Wörter): Mobbing am Arbeitsplatz (`adsSensitive: true`), Nein sagen lernen,
  Schweigen als Strafe (mit Kontroll-/Gewalt-Abgrenzung), Streit per WhatsApp, Streit im Urlaub (`season: 'sommer'`).
- **Saison-Logik** `isInSeason()`/`getSeasonalTopics()` in `src/data/topics/index.js`: Weihnachten Sep–Dez, Sommer Mai–Aug,
  nach Build-Datum. Startseiten-Banner und „Gerade aktuell“ auf `/themen/` richten sich danach → **regelmäßig deployen**.
- **Trainer: 30 Szenarien** (+12 für Geschwister, WG, Schwiegereltern, Ex).
- **Seitensuche** `/suche/` (Lupe im Header, Link auf 404): alle Einträge statisch gerendert (ohne JS = A–Z-Übersicht),
  Live-Filter mit Umlaut-Normalisierung, `?q=` teilbar. Kein externer Dienst.
- **Druckansicht** „Gesprächsplan drucken“ auf jeder Tool-Seite: druckt Übersicht + beide Wege, klappt `<details>` auf,
  blendet Header/Footer/Werbung/Feedback aus (`@media print` im Layout + Tool-Seite).
- `validate-data.mjs` prüft jetzt auch Hub-Dateien.

**Kennzahlen nach DL 5:** 67 Konflikte, 10 Kategorien mit Hub-Texten, 8 Methoden, 10 Themen, 30 Trainer-Szenarien,
187 HTML-Seiten, 6.512 interne Links, alle Prüfungen grün, 0 Audit-Findings.

**Offen / Empfehlung für DL 6**
1. Neue Kategorie **Kinder & Teenager** (Eltern-Perspektive, 6–7) – hohes Suchvolumen („Streit mit Teenager“, „Kind hört nicht“).
2. Konflikt-Seiten: `seoTitle` für die holprigsten 15 Titel pflegen (siehe IDEEN P1).
3. „Konflikt des Tages“ / Frische-Signal auf der Startseite, Title-Längen-Check im Linkprüfer.

---

## Durchlauf 6 – 2026-09-30/10-01
**Fokus:** neue, stark gesuchte Kategorie + CTR-Hebel (Seitentitel) + Nutzwert-Features. Nur 4 Agenten (Budget).

**Erledigt**
- **Neue Kategorie Kinder & Teenager** (`kinder`, Eltern-Perspektive, 6 Konflikte): handyzeit, hausaufgaben,
  respektloser-ton, zimmer-aufraeumen, ausgehzeiten, geschwisterstreit. Nur freigegebene Notrufnummern
  (bewusst **keine** weiteren Hilfetelefone ergänzt, da CHALLENGE nur die verifizierte Liste erlaubt);
  Jugendamt/Erziehungsberatung allgemein. Hub-Text `src/data/hubs/kinder.js` selbst geschrieben.
- **2 neue Methoden:** Vier-Ohren-Modell (Schulz von Thun), Feedback geben → 10 Methoden.
- **Kurze SEO-Titel** für alle 73 Tool-Seiten: `src/data/seo-titles.js` (≤ 48 Zeichen + Marke). Vorher 60–114 Zeichen.
  Ratgeber-Seiten: Kopf der Artikelüberschrift, sonst Suchphrase + „: Warum & was hilft“; optional `article.seoTitle`.
  Übersichtsseiten gekürzt. **Linkprüfer warnt jetzt bei `<title>` > 70 Zeichen** → aktuell 0 Warnungen.
- **„Satz kopieren“** unter jeder Skriptvariante (nur mit Clipboard-API sichtbar).
- **Trainer:** Standard ist jetzt „Schnelle Runde: 5 zufällige Situationen“; Deep-Link `#bereich-<kategorie>`
  (inkl. `hashchange`). Tool-Hubs verlinken „Üben: N Situationen mit …“.
- Startseite: „Häufige Konflikte“ + Handyzeit + Feiertage bei Schwiegereltern; Grid 4-spaltig (11 Kategorien).

**Kennzahlen nach DL 6:** 73 Konflikte in 11 Kategorien, 10 Methoden, 10 Themen, 2 Spiele (30 Szenarien),
203 HTML-Seiten, 7.085 interne Links, Daten-/Link-/Titelprüfung grün, 0 Audit-Findings.

**Offen / Empfehlung für DL 7**
1. Trainer-Szenarien für `kinder` (+3–6); Hub-Übersicht zeigt dann auch dort „Üben“.
2. Konflikttyp-Quiz („Wie streitest du?“) als 3. Spiel – teilbar, Social-Traffic.
3. Vorlagen-Seiten (druckbar): WG-Putzplan, Familienrat-Protokoll, Co-Parenting-Kostenliste.
4. Performance-Check (Lighthouse lokal) und Bild-/CSS-Größe prüfen – Core Web Vitals sind Ranking- und RPM-Faktor.

---

## Durchlauf 7 – 2026-10-01 (Mindestziel erreicht)
**Fokus:** drittes Spiel (teilbar), Vorlagen als Linkmagnet, Trainer komplett, Performance & Marke.

**Erledigt**
- **Konflikttyp-Test** `/spiel/konflikttyp/` (3. Spiel): 10 Alltagssituationen × 5 Antworten → einer von 5 Stilen
  (Rückzug, Harmonie, Klarheit, Brücke, Team) inkl. Gleichstand, Verteilung, Stärken/Risiken/Tipps, Methodenlinks.
  „Ergebnis teilen“ via Web-Share-API bzw. Kopieren (nur Stilname + Link, keine Antworten). Ohne JS: Legende
  zur Selbsteinordnung. Daten `src/data/quiz.js`. Ausdrücklich als Selbstreflexion, keine Diagnose, keine Markennamen.
- **Vorlagen-Silo** `/vorlagen/` + 4 druckbare Vorlagen (`src/data/vorlagen.js`): Gespräch vorbereiten (Checkliste
  mit Sicherheits-Check), Familienrat-Protokoll, WG-Vereinbarung (mit Putzplan-Tabelle, Feld `table`),
  Vereinbarung nach Streit. Papier statt Eingabefelder → keine Datenverarbeitung. Jede Tool-Seite verlinkt
  „Checkliste: Gespräch vorbereiten“.
- **Trainer: 36 Szenarien** (+6 für `kinder`) – alle 11 Kategorien abgedeckt.
- **Marke:** neues Favicon (SVG, Sprechblase mit zwei Punkten, Markengrün/Orange) statt Emoji-Favicon,
  `apple-touch-icon.png` (180 px), `theme-color`.
- **Performance-Check:** Tool-Seite ≈ 9 KB gzip HTML + 1 CSS-Datei (≈ 10 KB), keine Webfonts, keine Bilder,
  kaum JS → Core Web Vitals unkritisch. Größte Seiten: Trainer (108 KB roh), Suche (85 KB roh) – ok.
- Footer, Spiel-Hub (4 Karten), Startseite und Suche um Quiz und Vorlagen ergänzt.

**Kennzahlen nach DL 7:** 73 Konflikte / 11 Kategorien, 10 Methoden, 10 Themen, 3 Spiele (36 Trainer-Szenarien),
4 Vorlagen, 209 HTML-Seiten, 7.982 interne Links, alle Prüfungen grün, 0 Audit-Findings.

**Offen / Empfehlung für DL 8–10 (optional)**
1. Glossar `/glossar/` (30–40 Begriffe, kurz, stark verlinkt) – viele Long-Tail-Einstiege mit wenig Aufwand.
2. Weitere Kategorie mit kaufkräftigem Werbeumfeld: **Kund:innen & Dienstleister** oder **Vermieter:in**.
3. `favicon.ico` aus neuem SVG erzeugen (sharp kann kein ICO – z. B. PNG-in-ICO manuell schreiben).
4. OG-Bilder pro Silo (Methoden/Themen) für bessere Social-CTR.

---

## Durchlauf 8 – 2026-10-01 (optional)
**Fokus:** Long-Tail über Glossar, kaufkräftige Kategorie Wohnen/Miete, Marken-Details.

**Erledigt**
- **Glossar** `/glossar/` – bewusst **eine** umfangreiche Seite (40 Begriffe, A–Z-Sprungleiste, `DefinedTermSet`-JSON-LD,
  Anker `#<slug>`, Links zu Methoden/Themen/Konflikten) statt 40 dünner Einzelseiten (AdSense „Thin Content“).
  Daten `src/data/glossar.js`; Begriffe auch in der Suche (`/glossar/#slug`) und in `validate-data.mjs` geprüft.
- **Neue Kategorie Vermieter:in** (`vermieter`, 6 Konflikte): reparatur-verschleppt, nebenkostenabrechnung, schimmel,
  kommt-unangemeldet, mieterhoehung-gespraech, kaution-zurueck. Strikt **ohne Mietrechtsberatung** (kein §, keine Fristen,
  Beträge, „zulässig/Pflicht“) – Kommunikation + Dokumentation + Verweis auf Mieterverein/Beratung. Musternachrichten
  mit Einsetz-Feldern wie „[Datum]“. Hub-Text `src/data/hubs/vermieter.js`, SEO-Titel ergänzt.
- **favicon.ico** aus dem neuen SVG erzeugt (PNG-in-ICO, 48 px) – alle Icon-Varianten jetzt markenkonsistent.
- Footer: Glossar.

**Kennzahlen nach DL 8:** 79 Konflikte in 12 Kategorien, 10 Methoden, 10 Themen, 40 Glossarbegriffe, 3 Spiele
(36 Szenarien), 4 Vorlagen, 224 HTML-Seiten, 8.904 interne Links, alle Prüfungen grün, 0 Audit-Findings.

**Offen / Empfehlung für DL 9–10**
1. Trainer-Szenarien für `vermieter` (+3–6).
2. Weitere Themen mit hohem Suchvolumen: „Streit mit der Schwiegermutter“ ist abgedeckt – offen: „Konflikte im Team lösen“
   (Führungskräfte-Perspektive, B2B-RPM), „Mediation: Ablauf & Kosten allgemein“, „Trennung im Guten“.
3. Übergabe-Notizen (später in `STRATEGIE.md` §7 überführt): kompakte Übergabe an Hermes/Betreiber (Deploy-Checkliste, AdSense-Schritte, Pflege).

---

## Durchlauf 9 – 2026-10-01 (optional)
**Fokus:** Lücken schließen, Qualitäts-/Sicherheits-Audit, Übergabe vorbereiten.

**Erledigt**
- **3 neue Themen** (je ca. 1.800–2.000 Wörter): Konflikte im Team lösen (Führungskräfte, B2B-Umfeld),
  Trennung im Guten (`adsSensitive: true`, Sicherheitsabschnitt zuerst), Mediation einfach erklärt → 13 Themen.
- **Trainer: 42 Szenarien** (+6 `vermieter`) – alle 12 Kategorien abgedeckt.
- **Bugfix Werbesperre:** `GuideArticle.astro` übergibt jetzt `noAds` bei `adsSensitive` an das Layout. Vorher wurden auf
  sensiblen Methoden/Themen nur die Slots ausgeblendet, das AdSense-Script (→ Auto-Ads!) aber geladen.
  Mit Dummy-Kennung verifiziert. Zusätzlich „Schweigen als Strafe“ als sensibel markiert.
- **Audit:** keine Platzhalter/TODO/Lorem in `src/`; im HTML ausschließlich freigegebene Nummern; Sitemap 223 URLs ohne 404.
- **Übergabe-Notizen (später in `STRATEGIE.md` §7 überführt)**: Deploy-Checkliste für Hermes, AdSense-Aktivierung Schritt für Schritt, werbefreie Seiten,
  Rechts-Hinweis (Legal-Texte gegenprüfen lassen), Pflege-Regeln.

**Kennzahlen nach DL 9:** 79 Konflikte / 12 Kategorien, 10 Methoden, 13 Themen, 40 Glossarbegriffe,
3 Spiele (42 Szenarien), 4 Vorlagen, 227 HTML-Seiten, 9.046 interne Links, alle Prüfungen grün, 0 Audit-Findings.

**Plan DL 10 (letzter):** Abschluss-Politur, finaler Gesamt-Check, README/Doku finalisieren, Cron-Job beenden.

---

## Durchlauf 10 – 2026-10-01 (letzter, Loop beendet)
**Fokus:** Abschluss-Politur, Gesamt-Check, Übergabe.

**Erledigt**
- Cron-Job `00bb1ec2` per `CronDelete` beendet (Loop-Vorgabe: max. 10 Durchläufe).
- Startseite: Leiste „Mehr entdecken“ (Themen, Methoden, Üben, Vorlagen, Glossar, Suche).
- „Über uns“ listet alle Bereiche mit dynamischen Zahlen (Konflikte, Kategorien, Methoden, Themen, Übungen, Vorlagen, Glossar).
- Gesamt-Check: `npm run verify` grün (227 HTML-Seiten, 9.052 interne Links, 0 Titel-/Canonical-Warnungen),
  0 Audit-Findings, keine JS-Konsolenfehler auf Start, Tool-Seite, Trainer, Eskalations-Check, Konflikttyp-Test,
  Suche und Vorlage.

## Gesamtbilanz Loop (DL 1–10)
| Kennzahl | Start | Ende |
|---|---|---|
| Konflikte (Tool + Ratgeber) | 36 / 6 Kategorien | 79 / 12 Kategorien |
| Methoden | 0 | 10 |
| Themen-Leitartikel | 0 | 13 |
| Spiele / Übungen | 0 | 3 (Trainer mit 42 Szenarien, Eskalations-Check, Konflikttyp-Test) |
| Vorlagen | 0 | 4 |
| Glossarbegriffe | 0 | 40 |
| HTML-Seiten | 91 | 227 |
| Interne Links | ~1.950 | ~9.050 |
| Qualitätssicherung | keine | Daten-, Link-, Titel-, Canonical-, Orphan-, Nummernprüfung |
| Monetarisierung | – | AdSense-ready (env-gesteuert, sensible Seiten gesperrt) |

**Nächster Schritt liegt beim Menschen:** Hermes reviewt/deployt , Betreiber richtet Search Console
und AdSense ein (`STRATEGIE.md` §7) und lässt die Rechtstexte gegenprüfen .

---

## Livegang-/SEO-Runde – 2026-10-05 (vor dem ersten Push des Ausbaus)
Nach den Skills `website-livegang` und `website-seo-pflege`.

**Befunde und Korrekturen (jeweils mit neuer Prüfung, gegengetestet)**
- Impressum/Datenschutz waren indexierbar und in der Sitemap → `noindex, follow`, Sitemap-Filter in `astro.config.mjs`.
  Prüfung: `scripts/check-launch.mjs` (Sitemap ↔ noindex in beide Richtungen).
- Titel-Grenze war 70 (in Layout und Prüfung gleich falsch) → Google kürzt bei ~60. Layout hängt die Marke nur an, wenn sie passt;
  `check-links.mjs` warnt > 60.
- 67 Meta-Descriptions > 160 Zeichen → `fitDescription()` im Layout kürzt auf ganze Sätze (≤ 158); Prüfung warnt > 160.
- 10 doppelte Titel Tool ↔ Ratgeber → Ratgeber-Titel weicht aus („: Ursachen & Lösungen“); Prüfung auf doppelte Titel.
- 10 Stellen mit „rund um die Uhr“ im selben Satz wie das Männerhilfetelefon (CHALLENGE verbietet pauschale Zeiten) →
  Sätze getrennt; `validate-data.mjs` prüft das jetzt.
- Favicons in Vielfachen von 48 fehlten → `scripts/gen-icons.mjs` (eine Quelle: `public/favicon.svg`), 32/48/96/180 + ICO.
- `llms.txt` (aus Daten erzeugt), Datenschutz neu gegliedert (Kurzfassung, zentrale Nummern, Search Console als
  Nicht-Verarbeitung, Speicher-Tabelle, keine automatisierte Entscheidung).
- Über uns/Glossar aus Inhalten verlinkt (E-E-A-T); alle Inhaltsseiten ≥ 3 eingehende Links.

**GEO-Audit (geo-optimizer) – Vorher:** Live-Startseite (alter Stand) **33/100, critical** (robots 15, llms 0, schema 0,
meta 14, content 2). Nachher-Messung mit derselben Adresse nach dem Deploy.
**Fehlalarme (nicht umgesetzt):** `/.well-known/ai.txt`, `/ai/*.json` (kein Standard), „dünne Seiten“ bei Kontakt/Krisenhilfe/Übersichten.

**Deploy 2026-10-05:** 1. Versuch scheiterte an `npm ci` (Lockfile mit npm 11 erzeugt, Actions nutzt npm 10) →
Lockfile mit `npx npm@10 install --package-lock-only` neu erzeugt. **Regel:** Lockfile-Änderungen immer mit npm 10 erzeugen
und `npm ci` in sauberer Kopie testen. Live geprüft: 224/224 Sitemap-URLs 200, Icons/llms.txt/robots 200, Canonical korrekt,
Impressum noindex, Googlebot 200, Adressen ohne Slash → 301 auf die Slash-Fassung (konsistent).

**GEO-Audit nachher (gleiche Adressen):** Startseite 33 → **61**; Ratgeber 70, Methode 68, Thema 69 („good“); Über uns 53.
Danach ergänzt: sichtbare Redaktionszeile (rel=author → Über uns), `Person` mit fester `@id` (`src/config/site.ts`,
`AUTHOR_SCHEMA`) in allen Article-Schemas, `AboutPage`-Schema auf Über uns.
**Offen, nur Betreiber kann liefern:** `sameAs`-Profile (z. B. LinkedIn) für die Person-Entität.

---

## Messung vorbereitet – 2026-10-07
- Cloudflare Web Analytics (`PUBLIC_CF_ANALYTICS_TOKEN`, cookielos) und GA4 (`PUBLIC_GA_ID`, Einwilligung vor dem Laden)
  über `src/components/Analytics.astro`; Workflow reicht beide Variablen durch. Aktivierung: `STRATEGIE.md` §8.
- Datenschutzerklärung: Abschnitte, Kurzfassung und Speicher-Tabelle bedingt; Widerruf-Knopf (`data-consent-reset`).
- Neue Livegang-Blocker (gegengetestet): Messung ↔ Datenschutz-Abschnitt, GA direkt eingebunden, Messung/Banner auf
  `/hilfe-in-krisen/`, Test-Kennungen. Erster Lauf fand das versteckte Banner auf der Krisenseite → behoben.
- Browser-Test mit Test-Kennung (nur lokal): Banner vor Entscheidung, kein GA vor Zustimmung, „Ablehnen“ gespeichert,
  Widerruf auf der Datenschutzseite, GA-Config mit anonymize_ip/ohne Signale nach Zustimmung.
- `npm audit` (source-map-js, high) mit npm 10 behoben.

---

## Mini-Loop (5 Durchläufe) – ab 2026-10-07
Auftrag: offensichtlichste, schnellste Verbesserungen, genau 5 Durchläufe, keine SEO-Fehler. Cron `2-59/5 * * * *`
(Job ec258ed4), nach Durchlauf 5 beenden. Jeder Durchlauf: verify + audit grün → commit + push → Deploy prüfen.

### Mini 1
- H1 der Tool-Seiten mit Kontext: 14 Konflikte mit kurzen Titeln („Hört nicht zu“, „Kritisieren ständig“) bekommen die
  Suchphrase aus `seo-titles.js` als H1, sichtbar geschlechtergerecht („Partner:in hört nicht zu“). Löst auch doppelte H1
  (partner/freunde „Hört nicht zu“). Build-Audit: nur bekannte Fehlalarme.

### Mini 2
- Sitemap mit `lastmod` aus echten Inhaltsdaten (`published`/`updated` der Konflikte, Methoden, Themen) via
  `serialize` in `astro.config.mjs`; Übersichtsseiten ohne lastmod (kein ehrliches Datum). 181/224 URLs.
  Neue Livegang-Prüfung: lastmod gültig und nicht in der Zukunft. Regel: `updated` nur bei inhaltlicher Änderung setzen.

### Mini 3
- Inhaltsverzeichnis mit Sprungmarken in allen 79 Ratgeberartikeln (Abschnitts-IDs situation, ursachen, fehler,
  strategie, beispiele, hilfe, faq; nur vorhandene Abschnitte erscheinen).
- `check-links.mjs` prüft jetzt Sprungmarken (gleiche und andere Seite) gegen die IDs im Build; gegengetestet.
  Ausnahme: `#bereich-…` im Trainer (entsteht per JS-Filter, kein Element).

### Mini 4
- „Neu im Ratgeber“ (6 neueste nach `updated`/`published`) auf `/ratgeber/` – Frische-Signal + interne Links.
- Breadcrumbs (+ BreadcrumbList) auf `/ratgeber/` und `/konflikt/`.
- Kontext-Titel zentral in `src/data/display-title.js`: H1 der Tool-Seite und letzter Breadcrumb (Tool + Ratgeber) identisch.
- Deko-Emojis vor Überschriften `aria-hidden` (Konfliktseite, Hubs, Übersichten).

### Mini 5 (letzter, Cron ec258ed4 beendet)
- GitHub Actions auf aktuelle Hauptversionen (checkout v7, setup-node v7, upload-pages-artifact v5, deploy-pages v5) –
  beseitigt die Node-20-Abkündigungswarnung. Breaking Changes geprüft: Cache ist explizit `npm`, keine Dotfiles im Build
  (upload-pages-artifact ≥ v4 lässt sie weg), CI pusht nicht (Credential-Änderung in checkout v6 irrelevant).
- Abschlussprüfung live: Sitemap-URLs, Canonical, noindex der Rechtstexte (siehe unten im Commit-Verlauf).

**Bilanz Mini-Loop:** Kontext-H1 (14 Seiten), Sitemap-lastmod (181 URLs), Inhaltsverzeichnis in 79 Ratgebern,
Sprungmarken-Prüfung, „Neu im Ratgeber“, Breadcrumbs auf Übersichten, konsistente Titel, a11y-Emojis, Actions-Update.
Jede Änderung mit verify + audit grün, live geprüft.

---

## SEO-Abstrafungsschutz – 2026-10-08 (Branch `seo/abstrafungsschutz`, nicht deployt)
Grundlage: vollständige Prüfung (23 Punkte, Bericht im Chat). Umgesetzt ohne Rückfrage, auf eigenem Branch.

**Inhalt / Abstrafungsschutz**
- **Kannibalisierung Tool ↔ Ratgeber (79 Paare):** Ratgeber bekommen eigene Warum-Titel (`ratgeberTitle` in
  `src/data/quick-answers/<kat>.js`, z. B. „Warum Partner nicht zuhören – und was hilft“); Tool behält „…: So sprichst du es an“.
  Prüfungen: `validate-data.mjs` (Titelanfang Tool ≠ Ratgeber), `check-links.mjs` (gleicher Titelanfang auf 2 indexierbaren Seiten).
- **Antwort zuerst (C17):** „Kurz gesagt“-Box ganz oben auf allen 79 Tool- (Was sage ich?) und 79 Ratgeberseiten
  (Warum + was hilft) sowie Methoden/Themen (`summary`). Format: `docs/loop/QUICK-ANSWERS-FORMAT.md`.
- **Belege (A5):** `src/data/sources.js` mit verifizierten Quellen + Prüfdatum (CNVC/Rosenberg, Gordon P.E.T. 1970,
  Rogers & Farson 1957, Schulz von Thun 1981, Fisher/Ury 1981, Glasl/Haupt). Methoden zeigen „Quellen“ + `citation`
  im Article-Schema; Methoden ohne Urheber einen ehrlichen Hinweis. Krisenseite: Quellenblock, Nummern und
  Erreichbarkeit am 08.10.2026 auf den offiziellen Seiten geprüft (Männerhilfetelefon Mo–Do 8–20, Fr 8–15;
  WEISSER RING täglich 7–22).
- **Ehrliche Urheberschaft:** Autorenzeile „KI-gestützt erstellt, verantwortet von …“ (102 Artikel), „Über uns“ und
  `llms.txt` beschreiben die KI-Erstellung offen.
- **Kannibalisierung Übersicht ↔ Thema:** `/konflikt/partner/` umbenannt („Konflikte mit dem Partner: Gesprächspläne …“),
  Hubs verlinken passende Themen (`hub.topic`); Methoden verlinken Themen, die sie nutzen (z. B. Grenzen setzen ↔ Nein sagen).
- **Dünne Seiten:** `/suche/` noindex + aus Sitemap; `/spiel/`, `/vorlagen/`, `/kontakt/`, `/hilfe-in-krisen/` mit echtem
  Nutzen erweitert (keine Fülltexte).

**Technik**
- Description ≤ 155 (Layout + Prüfung), Überschriften-Sprung h1→h3 in Ratgebern behoben + Prüfung auf Sprünge,
  Links im Fließtext unterstrichen (a11y), `lastmod` für alle 223 Sitemap-URLs (Inhaltsdaten bzw. Git-Datum der Quelle;
  Workflow `fetch-depth: 0`) + Blocker bei fehlendem lastmod.

**Ergebnis:** verify/audit grün ohne Warnungen; Build-Audit: 0 Titel > 60, 0 Description > 155, 0 Sprünge, 0 doppelte
Titel/Descriptions; Lighthouse (lokal, mobil) 100/100/100/100 auf Start, Tool, Ratgeber, Methode.

**Offen (nur Betreiber):** DNS-Eintrag `www` → GitHub Pages; echte redaktionelle Durchsicht der wichtigsten Seiten
mit eigenen Beispielen/Erfahrungen (größter verbleibender Hebel gegen „Scaled Content“).

## Kritischer Loop (4 Durchläufe) – ab 2026-10-14

Auftrag je Durchlauf: (1) alle offenen Punkte erledigen, die ohne Betreiber gehen; (2) kritisch prüfen, was SEO/GEO
schadet, und selbst beheben. Jeder Durchlauf: `npm run verify` + `npm audit` grün → Commit/Push `main` → Live-Check.
Nach Durchlauf 4 Cron beenden.

### Kritisch 1 – 2026-10-14
- **Trainer vollständig:** +36 Szenarien → 78, jeder Konflikt hat eine Übung (außer Eifersucht, bewusst: Kontroll-Nähe,
  `adsSensitive`). Jede Tool-Seite verlinkt damit „Üben vor dem Ernstfall“ auf ihr Szenario (`#<id>`, Sprungmarken
  vom Linkprüfer geprüft). Position der „klar“-Antwort gleichmäßig verteilt; keine Rechts-/Zahlenaussagen (Erbe, Pflege,
  Gehalt, WG-Auszug geprüft).
- **adsSensitive geprüft:** nur Eifersucht hat Kontrolle als Kernthema; übrige Konflikte nennen Gewalt nur in der
  Sicherheitsweiche → unverändert.
- **SEO-kritisch – doppelte Übersichten:** Shingle-Vergleich (6-Wort-Folgen) aller Seiten: `/konflikt/<kat>/` und
  `/ratgeber/<kat>/` überschnitten sich zu 30–45 % (gleiche Kurzbeschreibung je Karte). Ratgeber-Übersicht zeigt jetzt den
  ersten Satz der Warum-Antwort (`ratgeberAnswer`) → alle indexierbaren Paare < 25 %. Übrig nur `/suche/` (noindex).
- **GEO:** `llms.txt` nennt Gesprächs-Trainer und „Über uns“ (Entstehung/Verantwortung).
- IDEEN bereinigt (Kinder, seoTitle, adsSensitive, HowTo, Trainer abgehakt).
- Nicht gemacht: `dateModified` pauschal auf 2026-10-08 heben – die Kurz-gesagt-Box ist eine kleine Ergänzung; ein
  Massen-Update des Datums wirkt wie Frische-Manipulation. Datum nur bei substanzieller Überarbeitung ändern.

### Kritisch 2 – 2026-10-14
- **Ich-Botschaft-Baukasten** `/spiel/ich-botschaft/` (offener P2-Punkt): vier Auswahllisten (Situation → Gefühl →
  Bedürfnis → Bitte), Satz wird live gebaut, Du-Botschaft zum Vergleich, Hinweise bei „Pseudo-Gefühlen“ (ignoriert,
  respektlos behandelt, ausgenutzt) und Urteilen statt Bedürfnis. Anrede (du/ihr/Sie) je Situation für die offene Frage.
  Ohne JS: Aufbau, 6 Vorher/Nachher-Beispiele, Stolperfallen – volle Seite, kein dünner Inhalt. Daten
  `src/data/ich-baukasten.js` (16 Situationen, jede verlinkt ihren Gesprächsplan; `validate-data.mjs` prüft Verweise/Anrede).
  Verlinkt von `/spiel/`, Methoden Ich-Botschaften + GFK, Footer, Suche, `llms.txt`, Über uns.
  Titel bewusst „Ich-Botschaft-Baukasten: …“ (Werkzeug-Intention) ≠ Methode „Ich-Botschaften“ (Erklär-Intention).
- Browser-Test: Bug gefunden und behoben (`data-du` an `<option>` kollidierte mit dem Kontrast-Absatz).
- **SEO-kritisch:** Live geprüft: http→https 301, ohne Slash → 301, 404 echt, `/index.html` mit Canonical auf `/`.
  `www.konfliktlotse.app` antwortet nicht (DNS, nur Betreiber). Sitemap-`lastmod` für neue, noch nicht committete
  Seiten: heutiges Datum statt fehlend (vorher Blocker).

### Kritisch 3 – 2026-10-14
Schwerpunkt: Snippets und strukturierte Daten (Audit-Skript über alle indexierbaren Seiten im Build).
- **Abgeschnittene Meta-Descriptions:** 56 Seiten endeten mit „…“ (Quelle > 155), 5 Ratgeber zeigten nur noch die
  Einstiegsfrage (fitDescription nahm nur den ersten Satz). Behoben an der Quelle: 20 Tool-Seiten bekommen eigene
  Metas (`src/data/tool-metas.js`, 110–155 Zeichen, `summary` bleibt unverändert für den Seiteninhalt), 16 Ratgeber-
  `article.meta` gestrafft, 11 statische Seiten, 4 Themen, 7 Hubs gekürzt. Ergebnis: 0 abgeschnittene Descriptions.
  Neue Warnung in `check-links.mjs` („Meta-Description abgeschnitten“), `validate-data.mjs` prüft `tool-metas` (Ziel + Länge).
- **Article-Schema:** `image` ergänzt (102 Artikel, bisher fehlend – Google empfiehlt es), Publisher der Methoden mit
  `url` + `logo` wie bei Ratgebern; `headline` > 110 Zeichen (10 Ratgeber) nutzt den kürzeren Seitentitel.
- **Doppelte FAQ-Fragen** (gleiche Frage auf 2–3 indexierbaren Seiten, 4 Fälle) spezifisch umformuliert
  (Kolleg:innen ×3, Geschwister/Bevorzugung, Vermieter/Kaution, Thema Versöhnen).
- Geprüft ohne Befund: JSON-LD parsebar auf allen Seiten, BreadcrumbList auf allen Unterseiten, dateModified ≥ datePublished.

### Kritisch 4 – 2026-10-14 (letzter Durchlauf, Cron beendet)
- **Snippets vollständig:** Tool-Seiten zeigten bei langer `summary` nur deren ersten Satz (z. B. „Ihr seid ein Paar,
  aber …“) – ohne Hinweis, was die Seite bietet. `tool-metas.js` jetzt für 58 Tool-Seiten (Situation + Angebot,
  variiert, 110–155 Zeichen); auch 3 zu knappe Chef-Seiten (< 100 Zeichen). Eifersucht-Meta benennt Kontrolle als Grenze.
- Startseite, Vorlage „Vereinbarung nach Streit“, Ich-Botschaft-Baukasten, Hilfe in Krisen: Description an der Quelle
  passend gemacht. Ergebnis Build: 0 Descriptions gekürzt, 0 unter 100 Zeichen (indexierbar).
- **Schutz vor Rückfall:** `BaseLayout` meldet im Build-Log `[seo] Description > 155 Zeichen, wird gekürzt: <pfad>`;
  `validate-data.mjs` blockiert `article.meta` > 155 und `tool-metas` außerhalb 110–155; `check-links.mjs` warnt bei „…“.

## Bilanz Kritischer Loop
- Erledigt ohne Betreiber: Trainer für alle Konflikte (78), Ich-Botschaft-Baukasten, doppelte Übersichten entschärft,
  vollständige Snippets auf allen indexierbaren Seiten, Article-Schema mit Bild, eindeutige FAQ, `llms.txt` ergänzt.
- **Bleibt nur für den Betreiber:** DNS `www` → GitHub Pages (antwortet derzeit nicht); Search Console einrichten und
  Sitemap einreichen; AdSense-/GA-/CF-Kennungen als GitHub-Variablen; `sameAs`-Profile für die Person; redaktionelle
  Durchsicht wichtiger Seiten mit eigenen Erfahrungen (größter Hebel gegen „Scaled Content“-Risiko).
- Bewusst nicht gemacht: Massen-Update von `dateModified`; weitere KI-Seiten in großer Zahl (erst Search-Console-Daten
  abwarten, dann Seiten auf Position 8–20 vertiefen).

## KISS-Check-Loop (3 Durchläufe) – ab 2026-10-15
Auftrag: App prüfen (einfach halten), funktioniert alles, sind wir bereit für Google & Co.?

### Check 1 – 2026-10-15
- Live-Crawl aller 224 Sitemap-URLs als Googlebot: alle 200, Canonical = eigene URL, kein noindex, Titel vorhanden.
- robots.txt erlaubt alles + nennt Sitemap; kein `X-Robots-Tag`. Search Console per DNS-TXT verifiziert.
  `site:konfliktlotse.app` liefert bereits Treffer → Seite ist im Index.
- **Bug behoben:** Titel wurden am ersten „:“ abgeschnitten – auch am Gender-Doppelpunkt („Konflikte unter Kolleg –
  Ratgeber“, „Konflikte mit Vermieter – …“). Jetzt Trennung nur an „: “ (5 Stellen, inkl. Kannibalisierungs-Prüfung).

### Check 2 – 2026-10-15
- Live im Browser bedient: Gesprächs-Trainer (Antwort → Feedback + „Nächste Situation“), Eskalations-Check (Ergebnis
  „Angespannt“), Konflikttyp-Test (Ergebnis), Ich-Botschaft-Baukasten (Satz, Du-Kontrast, Anrede „Sie“), Suche
  (`?q=` wird gesetzt), Tool-Seite (Modus „Beide Seiten“ → `?mode=two-party`, 3 Kopier-Buttons, Trainer-Link).
- Keine Konsolenfehler; 10 Kernseiten bei 375 px ohne horizontales Scrollen.
- 12 externe Links: alle erreichbar (cnvc.org antwortet Bots mit 406, im Browser 200).
- Keine Änderung nötig.

### Check 3 – 2026-10-15 (letzter, Loop beendet)
- Live erreichbar: llms.txt, OG-Bild, Favicons (ico/svg/apple-touch), Sitemap. Startseite 23 KB, ~0,5 s.
- Strukturierte Daten live (Beispiel Methode): Article mit Bild, Person, Publisher-Logo, Quellen, FAQPage, Breadcrumbs.
- Offen (nur Betreiber): `www.konfliktlotse.app` hat noch keinen DNS-Eintrag (Cloudflare: CNAME `www` →
  `freimoser.github.io`, DNS only). Optional: Bing Webmaster Tools (Import aus Search Console) für Bing/ChatGPT-Suche.

**Fazit KISS-Check:** Technik, Funktionen und Indexierbarkeit sind in Ordnung; einziger Fehler (Titel am
Gender-Doppelpunkt abgeschnitten) in Check 1 behoben. Seite ist bereits im Suchindex.

## Quick-Win-Loop (3 Durchläufe) – ab 2026-10-22
Auftrag: offene Aufgaben ohne Betreiber erledigen, SEO-/GEO-Gefahren beheben, schnelle Verbesserungen.

### Durchlauf 1 – 2026-10-22
- **IndexNow eingeführt** (`scripts/indexnow.mjs`, Schlüsseldatei `public/<key>.txt`, Job `indexnow` nach dem
  Deploy): meldet geänderte URLs (lastmod ≤ 2 Tage) an Bing/Yandex u. a.; `workflow_dispatch` mit `indexnow_all`
  meldet alle. Bing speist die ChatGPT-Suche → GEO-Hebel ohne Bing-Webmaster-Konto. Fehler brechen den Deploy nie ab.
  Einmalig alle URLs gemeldet.
- `/konflikt/chef/zu-viel-druck/`: Description war 96 Zeichen mit Gesundheitsaussage („machen dich krank“) → eigene
  Tool-Meta (151 Zeichen).
- `/konflikt/`: Kategorienamen als `<h2>` (Seite hatte keine Zwischenüberschriften).
- `npm audit`: Vite 8.2.x (high, nur Dev-Server) → 8.3.5 per `audit fix`.
- Audit gebaut (224 indexierbar): keine doppelten Titel/Descriptions, je 1 H1, alle Bilder mit alt, jede Seite ≥ 3
  interne Links, JSON-LD parsebar. `www` hat weiterhin keinen DNS-Eintrag (nur Betreiber).

### Durchlauf 2 – 2026-10-22
- Live geprüft: http→https, Pfade ohne Slash → 301 auf Slash-Version, `freimoser.github.io/konflikt-app/` → 301 auf
  die Domain, unbekannte Pfade → 404; noindex nur auf 404, Suche, Impressum, Datenschutz (nicht in der Sitemap).
- **Tool-Seiten (78) ohne Datum und ohne Seiten-Schema** → sichtbares „Stand: <Datum>“ und JSON-LD `WebPage` mit
  `datePublished`/`dateModified` (gleiche Quelle wie Sitemap-lastmod und Ratgeber), Autor und Publisher.
  Aktualitäts- und Herkunftssignal für Google und KI-Suchen; kein künstliches Datums-Update.

### Durchlauf 3 – 2026-10-22 (letzter, Loop beendet)
- KI-Crawler-Zugang live geprüft: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot,
  Google-Extended, Bingbot, CCBot, Applebot → alle 200; Cloudflare nur DNS (GitHub-IPs), keine Bot-Sperre.
- Sprungmarken `#bereich-<kategorie>` zum Trainer sind kein Fehler (per JS ausgewertet → Filter).
- **Grammatik „mit Geschwister“ / „mit Kinder & Teenager“** (Tool-Seiten, Ratgeber, Hubs, `llms.txt`) → neues Feld
  `nameDative` („Geschwistern“, „Kindern & Teenagern“), überall nach „mit“ verwendet.

**Bilanz Quick-Win-Loop:** IndexNow (alle 224 URLs gemeldet, künftig automatisch), Datum + WebPage-Schema auf 78
Tool-Seiten, korrigierte Meta (zu-viel-druck), H2 auf `/konflikt/`, Grammatik in Kategorie-Bezeichnungen, Vite-
Sicherheitsupdate. Offen nur für Betreiber: DNS `www`; optional Bing Webmaster Tools; AdSense-/Analytics-Kennungen.

### Rechtstexte-Check – 2026-10-22
- Live geprüft: keine Cookies, kein localStorage, keine Anfragen an Drittserver (Analytics/AdSense nicht konfiguriert)
  → Datenschutzerklärung stimmt mit der Technik überein. Ergänzt: Ich-Botschaft-Baukasten im Abschnitt „Übungen,
  Tests …“; Stand 22. Oktober 2026. Kontakt-E-Mail kommt zentral aus `src/config/site.ts` (kontakt@freimoser.de).
- Impressum (§ 5 DDG, § 18 Abs. 2 MStV) vollständig bis auf zweiten Kontaktweg (nur E-Mail) – Entscheidung Betreiber.
- AGB: keine nötig (kein Vertrag, keine Konten, keine Verkäufe).

## SEO/GEO-Loop (mind. 15 Durchläufe) – ab 2026-10-26
Auftrag: App verbessern, kreativ, Fokus auf SEO- und GEO-Wins, gängige SEO-Regeln einhalten.

### Durchlauf 1 – 2026-10-26
- **Fehlende Leerzeichen vor Links (15 Quellstellen, 28 Vorkommen auf 20 Seiten):** Astros HTML-Kompression entfernt
  den Zeilenumbruch vor einem `<a>` am Zeilenanfang → „Themen-RatgeberKonfliktgespräch“. Jetzt `{' '}<a`.
  Prüfung im gebauten HTML: 0 Vorkommen. (Wortverschmelzung stört Lesbarkeit und Textverständnis von Suchmaschinen.)
- Indexierbare Seiten: `robots` mit `max-image-preview:large, max-snippet:-1, max-video-preview:-1`
  (große Vorschaubilder in Discover/Bildern, volle Snippet-Länge; noindex-Seiten unverändert).
- Ratgeber (79): H1 lief in die Autorenzeile (negativer Abstand) → `margin: 0.5rem 0 0`.
- `PRODUCT.md` und `WEBSITE-STATUS.md` (Skill website-bauen/impeccable) eingecheckt.
- `npm audit`: undici (high) und zod (high) per `audit fix` aktualisiert (nur Build-Abhängigkeiten).

### Durchlauf 2 – 2026-10-26
- **Keyword-Recherche mit echten Daten** (DataForSEO, 174 Begriffe, ca. 0,17 $): `recherche/keyword-karte.md`.
  Volumen liegt bei Methoden (GFK 27.100, Vier-Ohren 6.600, Aktives Zuhören/Deeskalation je 4.400 …) und Mobbing
  (8.100); Konflikte sind Long-Tail (10–400).
- **Titel auf Suchbegriffe ausgerichtet:** neues Feld `seoTitle` für Methoden/Themen (11 Seiten, validiert ≤ 44 Zeichen),
  6 Tool-Titel (Mikromanagement, Nebenkostenabrechnung prüfen, Hund bellt, Kaution zurückfordern, Geschwisterstreit,
  Erbstreit) und 3 Ratgeber-Titel (Mikromanagement, Laute Nachbarn, Einseitige Freundschaft). Nur Titel, die der
  Inhalt deckt (z. B. „mit Beispielen“ nur bei Seiten mit Beispielen).

### Durchlauf 3 – 2026-10-26
- **Strukturierte Daten für Übersichten:** `ItemList` auf `/konflikt/`, 12 Kategorie-Hubs, `/ratgeber/`, 12
  Ratgeber-Kategorien (zusätzlich zur FAQ), `/vorlagen/`, `/spiel/`; `WebApplication` für Eskalations-Check und
  Konflikttyp-Test (wie Trainer/Baukasten). Neue Bausteine in `src/data/structured-data.js`.
- **Entität „Konfliktlotse“:** `Organization` mit `@id`, PNG-Logo (180 px), Gründer → Person-`@id`; `WebSite` und alle
  Artikel/Tool-Seiten verweisen per `publisher` auf dieselbe `@id` (vorher drei unterschiedliche, teils ohne Logo).
  Hilft Google/KI-Suchen, Seite, Herausgeber und verantwortliche Person als zusammengehörig zu erkennen.
- Zwischenfall: Ein Push enthielt einen fehlenden Import (Build auf GitHub rot, Deploy übersprungen, Live-Stand
  unverändert); sofort behoben. Ursache: Prüfkette wertete Textausgabe statt Exit-Code aus → ab jetzt Freigabe nur über
  Exit-Code von `npm run verify` und `npm audit --audit-level=low`.

### Durchlauf 4 – 2026-10-26
- **SERP-Abgleich „gewaltfreie kommunikation“ (27.100/Monat)** per DataForSEO: KI-Übersicht nennt die 4 Schritte und
  die „Giraffensprache“; „Ähnliche Fragen“: GFK nach Rosenberg, Giraffensprache, Konflikte gewaltfrei lösen; verwandte
  Suchen: Übungen, Sätze, Beispiele im Alltag.
- GFK-Seite ergänzt: Abschnitt **„Giraffensprache und Wolfssprache“** (mit Übersetzungsbeispielen), Abschnitt
  **„Übungen für den Alltag“** (Kamera-Test, Gefühl vs. Deutung, Bedürfnis hinter dem Vorwurf, Bitte vs. Forderung),
  FAQ „Was ist die Giraffensprache?“. `updated: 2026-10-26` (echte inhaltliche Erweiterung).

### Durchlauf 5 – 2026-10-26
- **Hilfe in Krisen:** alle 8 Notruf-/Hilfetelefonnummern als `tel:`-Links mit 44-px-Tippfläche; „Notruf 110“ im
  Krisenhinweis jeder Tool-Seite ebenfalls antippbar. (Vertrauen/Nutzbarkeit auf YMYL-nahen Seiten, mobil.)
- **SERP-Abgleich Vier-Ohren-Modell (6.600), Aktives Zuhören (4.400), Deeskalation (4.400)** per Recherche-Agent:
  - Vier-Ohren: Abschnitt „Übungen zum Vier-Ohren-Modell“, FAQ Watzlawick vs. Schulz von Thun, FAQ Beziehung,
    Begriffe Nachrichtenquadrat/Sender/Empfänger.
  - Aktives Zuhören: Abschnitt „Aktives Zuhören üben“, FAQ Carl Rogers (Empathie, Wertschätzung, Echtheit),
    „Verbalisieren“ als Zweitname.
  - Deeskalation: Kopfbegriff ist überwiegend Pflege/Polizei-Training – Seite bleibt bewusst „im Streit“; ergänzt
    Abschnitt „Körpersprache und Abstand“, FAQ Definition (mit Synonymen), FAQ Deeskalationstraining (Abgrenzung).
    „12 Grundregeln“ eines Anbieters bewusst nicht übernommen.
  - Alle drei mit `updated: 2026-10-26`.

### Durchlauf 6 – 2026-10-26
- Methodenseiten geprüft: „Kurz gesagt“-Definition steht bereits ganz oben (gut extrahierbar) – keine Änderung.
- **Glossar 40 → 47 Begriffe** (je `DefinedTerm`, Sprungmarke, Querverweise): Eskalationsstufen nach Glasl,
  Giraffensprache, Harvard-Konzept, Konfliktgespräch, Mikromanagement, Mobbing, Verbalisieren – alle aus der
  Keyword-/SERP-Recherche (Definitionsfragen in „Ähnliche Fragen“/KI-Übersichten). Nur gesicherte Fakten.

### Durchlauf 7 – 2026-10-26
- **Lighthouse (lokal, mobil)** auf Startseite, Tool-Seite, GFK-Methode: je 100 Performance / 100 Barrierefreiheit /
  100 Best Practices / 100 SEO; LCP ≈ 1,0 s, CLS 0, TBT 0 ms. Offene Hinweise: render-blockierendes Stylesheet,
  kurze Cache-Dauer (GitHub Pages fest 10 min, nicht änderbar).
- **CSS inline** (`build.inlineStylesheets: 'always'`, 5–11 KB je Seite): kein Stylesheet-Request mehr vor dem ersten
  Rendern. Tool-Seite 42 KB roh / 10 KB gzip.
- **SERP-Abgleich Mobbing (8.100), Glasl (1.900), Grenzen setzen (1.900)** per Recherche-Agent, umgesetzt:
  - Mobbing: Abschnitt „Mobbing durch Vorgesetzte (Bossing)“, Betriebsärzt:in und Schwerbehindertenvertretung als
    Ansprechstellen, FAQ „Ist Mobbing strafbar?“ (ohne Paragrafen, Verweis auf Fachanwält:in/Polizei), FAQ „Soll ich
    wegen Mobbing kündigen?“ (vorher beraten lassen). Keine Fristen/Dauern („3 Monate“ aus KI-Übersicht bewusst nicht).
  - Glasl: „Die 9 Stufen auf einen Blick“ als erste Liste (Snippet-tauglich, mit Namensvarianten), FAQ Beispiel am
    Arbeitsplatz, FAQ heiße/kalte Konflikte. Deeskalations-„Regeln“ anderer Modelle bewusst nicht übernommen.
  - Grenzen setzen: „Welche Arten von Grenzen gibt es?“, „Warum fällt Grenzen setzen so schwer?“, „Übungen zum
    Grenzen setzen“ (u. a. Bedenkzeit-Satz), FAQ Beziehung. Eltern-Intention („bei Kindern“) als eigene Idee notiert.
  - Alle drei `updated: 2026-10-26`.

### Durchlauf 8 – 2026-10-26
- **Glossar als Begriffsnetz:** Methoden-/Themenseiten zeigen „Begriffe aus dem Glossar“ (19 Seiten, Begriff +
  erster Definitionssatz, Link auf `/glossar/#…`) und nennen sie im Article-Schema als `mentions` (`DefinedTerm`).
  47 Tool-Seiten verlinken passende Glossarbegriffe. Stärkt interne Verlinkung und Entitätsbezüge für GEO.
- **SERP-Abgleich Ich-Botschaften (2.400), Harvard-Konzept (1.300), Feedback geben (1.300)**, umgesetzt:
  - Ich-Botschaften: Abschnitt „Übungen und Satzschablone“, FAQ „drei oder vier Bestandteile?“ (Gordon vs. GFK),
    FAQ Nachteile. Gordons Typologie (konfrontierend/anerkennend/…) mangels gesicherter Quelle nicht übernommen.
  - Harvard: Abschnitt „Harvard-Konzept in der Mediation“ (inkl. Orangen-Beispiel aus dem Buch), FAQ
    Verhandlungsstrategien (positions- vs. sachbezogen), FAQ Kritik/Grenzen.
  - Feedback: SBI-Modell und WWW-Regel benannt, Abschnitte „Positives Feedback formulieren“ und „Feedbackregeln auf
    einen Blick“, FAQ WWW-Regel. „Feedbackregeln nach Schulz von Thun“ bewusst nicht zugeschrieben.
  - Alle drei `updated: 2026-10-26`.

### Durchlauf 9 – 2026-10-26
- **Themen-Chancen recherchiert** (Recherche-Agent, DataForSEO, ca. 0,35 $): 12 neue Cluster mit Volumen in
  `recherche/keyword-karte.md`, plus bewusst abgelehnte Begriffe (Diagnose-/Rechts-/Missbrauchsnähe).
- **Neue Methode `/methoden/watzlawick-axiome/`** (4.400 + 2.400 + 2.400 + 720/Monat, bisher keine Seite):
  5 Axiome in eigenen Worten, Alltagsbeispiele, Interpunktions-Kreislauf, Schritte, Beispiel, Grenzen, 5 FAQ, Quelle
  (Watzlawick/Beavin/Jackson 1967/1969). Verlinkt aus Methodenübersicht, Vier-Ohren-Modell, Glossar
  (Metakommunikation), `llms.txt` und Sitemap automatisch.

### Durchlauf 10 – 2026-10-26
- SERP „mental load“ geprüft: Definition, Anzeichen, Tests, Mütter/Familie; Gesundheitsportale dominieren.
- **Neues Thema `/themen/mental-load/`** (9.900/Monat) mit eigenem Blickwinkel „in der Beziehung ansprechen und fair
  aufteilen“: Definition (Ausführen vs. Verantworten), Anzeichen, warum Gespräche scheitern („helfen“), Formulierungen,
  ganze Zuständigkeiten statt Einzelaufgaben, Perspektive der weniger belasteten Person, Beispiel, 5 FAQ. Keine
  Statistiken, kein Test-Versprechen. Glossar-Eintrag „Mental Load“; 16 Seiten verlinken (Konflikte, Methoden, Hubs).

### Durchlauf 11 – 2026-10-26
- **Bestehende Seiten auf recherchierte Begriffe erweitert** (statt neuer Seiten, keine Kannibalisierung):
  „Silent Treatment“ (4.400) als FAQ in Schweigen als Strafe; „Win-win-Situation“ (3.600) in der Glossar-Definition;
  Ratgeber-Hub Nachbarn heißt jetzt „Nachbarschaftsstreit verstehen …“ (2.900); FAQ „Was ist konstruktive Kritik?“
  (1.900) in Feedback geben; FAQ „Wie mache ich respektvoll Schluss?“ (720) in Trennung im Guten (mit Sicherheitshinweis).

### Durchlauf 12 – 2026-10-26
- **Neues Thema `/themen/passiv-aggressives-verhalten/`** (5.400 + 1.600/Monat): Definition (Verhalten, keine
  Persönlichkeit), 6 Alltagsbeispiele (Beziehung, Job, WG), mögliche Hintergründe ohne Diagnose, Formulierungen zum
  Reagieren, Grenzen/Absprachen, Perspektive „wenn ich selbst so reagiere“, Beispiel (WG-Zettel), 5 FAQ inkl.
  „Ist das eine Störung?“ (keine Ferndiagnose). Glossarbegriff verweist auf die Seite; 6 Seiten verlinken.

### Durchlauf 13 – 2026-10-26
- **Neue Methode `/methoden/drama-dreieck/`** (2.900/Monat): Rollen Opfer/Verfolger/Retter (als Rollen, nicht als
  Etiketten), Rollenwechsel und „versteckter Gewinn“, Beispiele Familie/Beziehung/Job, Erkennen, Ausstieg über das
  Gewinner-Dreieck (Acey Choy 1990), Beispiel, 5 FAQ; Quellen Karpman 1968 und Choy 1990; Grenzen: echte Gewalt ist
  keine „Rolle“. Glossarbegriff „Drama-Dreieck“.
- Datenprüfung blockiert jetzt Methoden-/Themen-Meta > 155 Zeichen (vorher nur Build-Warnung).

### Durchlauf 14 – 2026-10-26
- **Gesamt-Audit nach den Inhaltserweiterungen:** 228 indexierbare Seiten, keine doppelten Titel/Descriptions, je
  1 H1, alle Bilder mit alt, JSON-LD fehlerfrei, keine verklebten Links, Titel ≤ 60, Descriptions 100–155, jede Seite
  ≥ 3 interne Links (neue Seiten: Watzlawick 14, Drama-Dreieck 13, Mental Load 16, Passiv-aggressiv 6).
- **Neue Methode `/methoden/schlagfertig-reagieren/`** (Schlagfertigkeit 2.400 + schlagfertige Antworten 320):
  5 Techniken ohne Gemeinheit (Nachfragen, Wiederholen, Teilzustimmung, Umdeuten, Ebene ansprechen), Antworten auf
  Killerphrasen und Sticheleien, „wenn dir nichts einfällt“, Grenze statt Pointe bei Beleidigungen, Beispiel, 5 FAQ.
  Ohne Einzelquelle (Hinweis statt erfundener Urheberschaft). Glossar „Killerphrase“ verweist auf die Methode.

### Durchlauf 15 – 2026-10-26 (Loop beendet)
- **Neues Thema `/themen/ghosting/`** (27.100/Monat): Bedeutung, klare Abgrenzung zu Schweigen als Strafe, Kontaktpause
  und Kontaktabbruch zum Selbstschutz, Gründe ohne Ferndiagnose, Formulierungen für Dating/Freundschaft/Bewerbung,
  Loslassen, fair beenden statt ghosten, Beispiel, 5 FAQ. Glossarbegriff „Ghosting“. Jetzt 230 indexierbare Seiten.

**Bilanz SEO/GEO-Loop (15 Durchläufe):**
- Technik: Leerzeichen vor Links (28 Stellen), Robots-Preview-Direktiven, Ratgeber-H1-Abstand, CSS inline (Lighthouse
  100/100/100/100), `tel:`-Links auf der Krisenseite, Entität `Organization` mit einheitlichem `publisher`, `ItemList` auf
  allen Übersichten, `WebApplication` für Tests, Glossar als Begriffsnetz mit `mentions`; Prüfungen für `seoTitle` und Meta.
- Recherche (DataForSEO, gesamt ca. 1,2 $): Keyword-Karte mit 174 Begriffen, 12 neue Themen-Cluster, 9 SERP-Abgleiche.
- Inhalte: 20 Titel auf Suchbegriffe ausgerichtet; 12 Methoden/Themen nach SERP-Abgleich erweitert (GFK, Vier-Ohren,
  Aktives Zuhören, Deeskalation, Mobbing, Glasl, Grenzen, Ich-Botschaften, Harvard, Feedback, Schweigen, Trennung);
  Glossar 40 → 49; 6 neue Seiten: Watzlawick-Axiome, Mental Load, Passiv-aggressiv, Drama-Dreieck, Schlagfertigkeit,
  Ghosting (zusammen > 70.000 Suchen/Monat im Kernbegriff).
- Bewusst nicht: Gaslighting, toxische Beziehung, Love Bombing, Bossing u. a. (Diagnose-/Rechts-/Missbrauchsnähe).
- Offen für später: People Pleaser, Familienstreit, Geburtstag vergessen, Lästern, Schmollen, Konfliktarten (SERP vorher prüfen).

## Arbeitsstunde 2026-11-04 (Betreiber abwesend)

### Design-/Barrierefreiheits-Fehler aus der unabhängigen Prüfung (Phase 6, nur eindeutige Fehler)
- Karten „Mehr Hilfe zum Thema“ waren komplett unterstrichen (globale Link-Regel) → Klasse `ml-card`, Unterstreichung
  nur beim Hover am Titel.
- Fokusrahmen Orange (~2:1 Kontrast) → Dunkelgrün (≥ 3:1, WCAG 1.4.11). Badge „Allein“ Kontrast auf ≥ 4,5:1.
- Tippflächen ≥ 44 px: Menülinks (Kopfzeile dafür schmaler gepolstert, Höhe fast unverändert), Fußzeilen-Links,
  Brotkrumen, Kopieren-Knöpfe, „Verwandte Konflikte“-Pillen. Brotkrumen-Trenner sichtbarer.
- Startseite mobil: Knöpfe brachen um („Konflikt lösen“ / Pfeil) → unter 420 px untereinander, ohne Umbruch.
- Ratgeber mobil: doppelter Seitenrand (Text ~40 px eingerückt) → gleicher Rand wie alle Seiten.
- Geprüft in der Vorschau bei 375 px: kein seitliches Scrollen, Nav-Links 44 px, Karten ohne Unterstreichung.
- Nicht umgesetzt (braucht Entscheidung): Gesprächspläne höher auf Tool-Seiten, Krisen-Block nach oben, Reihenfolge
  Startseite/Hubs, Textänderungen (Do/Don't, Etiketten).

### Neue Themen (Entwürfe von Recherche-Agenten mit je 1 SERP-Abfrage, von mir gegengelesen)
- **`/themen/people-pleaser/`** (22.200/Monat): Muster erkennen, Herkunft ohne Schuldzuweisung, Kosten, neue Sätze für
  Alltagsmomente (bewusst abgegrenzt von „Nein sagen lernen“ und „Grenzen setzen“), Perspektive des Umfelds, 5 FAQ
  (u. a. „Ist das eine Störung?“ → keine Diagnose, Hinweis auf Hilfe).
- **`/themen/konfliktarten/`** (Konfliktarten 1.600 + Konflikt Definition 1.600 + Konfliktlösungsstrategien 390):
  Definition, sechs Konfliktarten nach Thema mit Beispiel und „was hilft“, nach Beteiligten, heiß/kalt (Glasl) und
  latent/offen, fünf Konfliktstile (Thomas & Kilmann), Verweis auf Konflikttyp-Test. Symbol und eine FAQ geändert, um
  Doppelungen zu vermeiden.
- **Neues Skript `scripts/seo-audit.mjs`** (`npm run audit:seo`, jetzt Teil von `npm run verify`): doppelte
  Titel/Descriptions, H1, alt, JSON-LD, verklebte Links, Längen, interne Links. Stand: 232 Seiten, keine Befunde.
- **`/themen/geburtstag-vergessen/`** (5.400/Monat): SERP gemischt (etwa die Hälfte Sprüche/Karten, KI-Übersicht und
  „Ähnliche Fragen“ = Entschuldigen/Wiedergutmachen, Platz 2 = „wenn jemand deinen Geburtstag vergessen hat“). Seite
  deckt beide Seiten ab: Sätze je Beziehung, was man nicht sagt, Wiedergutmachen ohne Übertreiben, 3 ehrliche
  Nachträglich-Beispiele, „dein Geburtstag wurde vergessen“; verweist auf „Richtig entschuldigen“ statt zu doppeln.
- Glossar 49 → 52 (People Pleaser, Latenter Konflikt). Jetzt 233 indexierbare Seiten.
- **`DESIGN.md` + `.impeccable/design.json`** (impeccable-documenter, aus dem ausgelieferten Code abgeleitet):
  Tokens, Typo-Skala, Radien, Komponenten, Regeln („Stripe Means Type“ = Randleisten sind gewollt), Do/Don't.
- Beim Dokumentieren gefunden und behoben: Textmarkierung und Hover „btn-secondary“ (weiß auf `primary-light` ≈ 3,8:1)
  → `primary` (≥ 4,5:1); Verwandte-Pillen im Ratgeber und Linklisten in Methoden/Themen auf min. 44 px.
- Nicht übernommen (bewusst offen): Großbuchstaben-Etiketten über H1, Werbe-/Feedback-Labels – gehören zur offenen
  Aufbau-Entscheidung.

## Umsetzung SEO-Audit (2026-11-29, Freigabe „Löse alles“)

### Paket 1 – Tool-Seiten (A), Anlaufstellen (B), Autorenzeile
- **Aufbau aller 79 Tool-Seiten:** „Kurz gesagt“ → Krisenhinweis → **Gesprächsplan sofort sichtbar** (Sätze zuerst,
  „Klar & Direkt“ vorn, dann Vorbereitung, Schritte, Reaktionen, Grenze, nächster Schritt) → Anlaufstellen →
  Hintergrund („Warum es zu diesem Konflikt kommt“: Problem, Ursachen, „Das hilft / Lieber nicht“) → gemeinsamer Ablauf
  als aufklappbarer Bereich. Kein Inhalt mehr per `display:none` versteckt; Sätze nach ~120 statt ~700 Wörtern.
  Alte Links `?mode=one-party|two-party` springen zum passenden Teil (zwei-Parteien-Bereich öffnet sich). Druck öffnet
  den gemeinsamen Ablauf automatisch.
- **Autorenzeile** „KI-gestützt erstellt, verantwortet von …“ jetzt auch auf allen 79 Tool-Seiten (vorher nur Schema).
- **Neu `src/data/escalation.js`:** „Wenn das Gespräch nicht reicht: weitere Schritte und Anlaufstellen“ je
  Lebensbereich (11 Kategorien) auf Tool- und Ratgeber-Seiten – Notizen, Hausverwaltung, Schiedsämter/Gütestellen,
  Ordnungsamt, Mieterverein, Betriebsrat, Gewerkschaft, Überlastungsanzeige (mit Beratung), Jugendamt,
  Familienberatung, Pflegestützpunkte, Fachanwält:innen. Bewusst ohne Paragrafen, Fristen, Ruhezeiten.
- `npm audit`: Astro 7.3 → 7.4.13 (moderate, Dev-/Node-Adapter-Lücken).

### Paket 2 – Performance, Tippflächen, Schema, Vertrauen
- **Gesprächs-Trainer CLS 0,34 → behoben:** Inline-Skript setzt `trainer-js` vor dem ersten Rendern; bis das
  Hauptskript läuft, sind Steuerung und nur die erste Situation sichtbar (gleiche Höhe wie danach).
- **Tippflächen:** Brotkrumen min. 44 px hoch, Notrufnummern min. 44 × 44 px.
- **Schema:** `WebSite` mit `@id` (`/#website`), alle Seiten verweisen per `isPartOf` darauf (vorher anonyme Kopien,
  einmal ohne Schrägstrich); Artikel mit eigenem `@id` und `mainEntityOfPage` als `WebPage`; Glossar-Set und -Begriffe
  mit `@id`, `mentions` verweisen per `inDefinedTermSet`; `WebApplication` mit `offers` (kostenlos), Publisher,
  `isPartOf`; Person mit Beschreibung und `worksFor`; Organisations-Logo jetzt 512 × 512 (`public/logo-512.png`, aus
  `favicon.svg` über `scripts/gen-icons.mjs`); „Hilfe in Krisen“ mit `WebPage` inkl. `lastReviewed`.
- **404:** kein `canonical`/`og:url` mehr (nur noindex). `BaseLayout` akzeptiert `canonical={false}`.
- **„Über uns“:** Versprechen an den Bestand angepasst (Quellen mit Prüfdatum: Methoden und Hilfetelefone; Datum auf
  Gesprächsplänen, Ratgebern, Methoden, Themen) und die tatsächlichen automatischen Prüfungen genannt.

### Paket 3 – Inhalte (C, GEO, Suchintention)
- **Vorlagen-Eindruck der Ratgeber reduziert:** neuer Mechanismus `src/data/ratgeber-headings.js` (validiert);
  15 meistgesuchte Ratgeber mit eigenen, themenbezogenen H2 (z. B. „Woher kommt Eifersucht in der Beziehung?“).
  12 Kurzantworten neu formuliert (Satz 2 ohne „Langfristig“), übrige 66 Satzanfänge auf fünf Varianten verteilt
  (vorher 58× „Langfristig“ + ~22× „Dauerhaft“). Regel in `QUICK-ANSWERS-FORMAT.md` ergänzt.
- **Themen-„Kurz gesagt“ als echte Antwort:** 18 von 20 Themen-Zusammenfassungen beginnen jetzt mit Definition bzw.
  Kernantwort statt „Hier erfährst du …“ (zitierfähig für KI-Übersichten).
- **Tabellen** (neu in der Methoden-/Themenvorlage, mobil als Karten): GFK-Schritte, GFK-Wortliste Gefühle/Bedürfnisse
  (inkl. „keine Gefühle, sondern Deutungen“), Watzlawicks 5 Axiome, Ghosting vs. Schweigen vs. Kontaktpause vs.
  Selbstschutz.
- **Chef-Paar getrennt:** Ratgeber-Titel „Chef macht zu viel Druck: Ursachen und Wege“ (Tool: „Zu viel Druck vom Chef:
  So sprichst du es an“).
- **Kategorieseiten mobil:** nur der erste Einleitungsabsatz vor der Auswahl, Rest danach → erste Karte bei 360 px auf
  dem ersten Bildschirm. Hub-Text „machen dich krank“ entschärft.
- Nicht übernommen: Nav-Schrift 0,85 rem bei ≤ 390 px (läuft bei 360 px über – zurückgenommen); Descriptions, die mit
  dem Suchbegriff/Titel beginnen (übliche Praxis, kein Befund); Content-Signal in robots.txt (Entscheidung offen, alles
  erlaubt ist kein Nachteil).

### Betreiber-Aufgaben (2026-11-29, mit Claude Web erledigt)
- `www` per CNAME → `freimoser.github.io` (DNS only): geprüft, `https://www.` und `http://www.` → 301 auf
  `https://konfliktlotse.app/`.
- Bing Webmaster Tools per Import aus der Search Console, Sitemap eingereicht (Verarbeitung offen).
- Outreach-Vorlagen für Beratungsstellen/Schulsozialarbeit/Betriebsräte erstellt (Versand durch den Betreiber).
- Offen: `sameAs`-Profil-URLs vom Betreiber → dann in `src/data/structured-data.js` / Über-uns-Schema eintragen.

## Weg zu 90+ im nächsten Audit (2026-11-29)

### Eigene Vorschaubilder
- `src/pages/og/[...slug].png.ts` erzeugt beim Build 233 Open-Graph-Bilder (1200×630, Markendesign mit Seitentitel und
  Kennzeichnung, z. B. „Ratgeber · Partner:in“), Daten in `src/data/og-pages.js`. `BaseLayout` nutzt automatisch das
  Bild der Seite; Article-`image` und `primaryImageOfPage` (Tool-Seiten) verweisen darauf. PNGs werden nicht
  eingecheckt (≈ 5 MB im Build). `sharp` jetzt direkte Dev-Abhängigkeit.

### Schaubilder, Quellen, Überschriften
- **4 Schaubilder** (SVG im Markendesign, mit Alt-Text und Bildunterschrift; neue `figure`-Option in der Vorlage):
  GFK-Schritte, Vier-Ohren-Modell, Glasl-Treppe (3 Ebenen), Drama-Dreieck. Erste Bildinhalte der Seite überhaupt.
- **Quellen für Themen** (`topicSources`, geprüft 2026-11-29): Mediation (MediationsG § 1), Konfliktarten (Glasl,
  Thomas-Kilmann 1974), Mobbing, Mental Load, Ghosting (Wikipedia). Themen ohne Einzelquelle zeigen keinen Block.
- **Ratgeber-Überschriften für alle Bereiche:** Mechanismus auf Dateien je Bereich verteilt
  (`src/data/ratgeber-headings/<bereich>.js`), damit parallel geschrieben werden kann.

### Nach-Audit 2026-11-29 und Nachbesserungen
- Nach-Audit (5 Agenten + Lighthouse): Technik 91, Inhalt 76, Schema 86, GEO 67, On-Page 78, Performance 100
  (alle vier Lighthouse-Kategorien 100 auf 4 Seiten).
- Behoben danach: verschlucktes Leerzeichen „verantwortlich istSerdar“ (+ Übungsseite) – neue Prüfung
  „Verklebte Wörter“ im SEO-Audit; Themen-Vorlage mit passenden Bezeichnungen („Schritt für Schritt“, „Wo die Grenzen
  dieses Ratgebers liegen“); Ratgeber-Block „Methoden und Themen, die dir weiterhelfen“; Konflikttyp-Test nennt das
  Thomas-Kilmann-Modell (vereinfachte eigene Fassung); 615 gerade Anführungszeichen → „…“; Tabellen Mental Load
  (Einzelaufgabe vs. Zuständigkeit) und Konfliktstile; Emojis aus H3 der Tool-Seiten; WebApplication mit offers für
  Trainer/Baukasten; Brotkrumen auf Über uns/Krisenseite; WebPage-@id; Referrer-Policy.
- **Krisenseite ergänzt** (an offiziellen Seiten geprüft 2026-11-29): Nummer gegen Kummer 116 111 / Elterntelefon
  0800 111 0550, Österreich 142 / 147, Schweiz 143 / 147; Nummernliste in Validierung und Leitfaden erweitert.
- Suchintention: Nachbarn-Anlaufstellen mit „Lärmprotokoll“ und Hinweis, wo Ruhezeiten verbindlich stehen (ohne
  Regeln zu nennen); eigene Meta für „Nachbar zu laut“; Chef-Tool-Titel „Überlastung beim Chef ansprechen: Was sagen?“
  (trennt vom Ratgeber). Zusätzliche Quellen: Rosenberg (Junfermann), Daminger 2019 (DOI per Crossref geprüft), FES.

### Cloudflare-Proxy (Punkt 3) – Vorbereitung 2026-11-29
- Datenschutzerklärung: neuer Abschnitt „Auslieferung und Schutz über Cloudflare“ (Verbindungsdaten, Art. 6 Abs. 1
  lit. f, USA-Übermittlung, EU-US DPF – bestätigt in Cloudflares Datenschutzerklärung, mögliches Sicherheits-Cookie
  nach § 25 Abs. 2 TDDDG), Kurzfassung angepasst, Stand 29. November 2026. Schalter `CF_PROXY_ENABLED` in
  `src/config/site.ts` (bei Rückkehr zu „DNS only“ auf false).
- Einstellungen in Cloudflare (durch den Betreiber): Proxy an, SSL „Full“, Always Use HTTPS, Transform Rule mit
  Sicherheits-Headern, KI-Crawler-Blockade und Bot Fight Mode aus.

### Weitere Verbesserungen ohne Betreiber (2026-11-29)
- **Glossar ↔ Wikipedia/Wikidata:** 33 Begriffe mit geprüfter Entsprechung (Wikipedia-API, nur bei gleicher
  Bedeutung; z. B. „Grenze“ = Landesgrenze bewusst nicht) als `sameAs`; Methoden/Themen mit `about`-Entität.
- **Tool-Seiten:** zusätzlich `Article`-Schema (Überschrift, Beschreibung, Bild, Datum, Autor), WebPage verweist.
- **Ratgeber:** sichtbare „Fachliche Grundlage“ (verlinkte Methoden) und `citation` mit deren Quellen.
- **Führungskräfte-Hinweis** auf Chef- und Kollegen-Tool-Seiten (Konflikte im Team lösen, Konfliktgespräch).

---

## 2026-12-01 – Search-Console-Auswertung und Klickraten
**Ausgangslage (GSC, 3 Monate):** 115 Klicks, 6.770 Impressionen, CTR 1,7 %, Ø Position 18,4.
Indexiert 142, nicht indexiert 95 (davon 87 „Gefunden – zurzeit nicht indexiert“, 3 noindex gewollt,
1 Weiterleitung). Bing: Sitemap „Success“, 233 URLs. Cloudflare-Proxy aktiv, alle sechs
Sicherheits-Header live geprüft; www und http leiten per 301 weiter; GPTBot/Googlebot erhalten 200.

**Erledigt**
- Ratgeber-Titel von „Warum …“ auf die tatsächliche Suchformulierung umgestellt, wo die Seiten auf
  Platz 6–21 viele Impressionen, aber kaum Klicks haben: freunde/sagt-immer-ab, freunde/geliehenes-geld,
  kinder/ausgehzeiten, kinder/zimmer-aufraeumen, nachbarn/parkplatz-streit,
  ex-partner/redet-schlecht-vor-kindern (0 Klicks auf Platz 5,8), schwiegereltern/feiertage-aufteilen
  (saisonal: „Weihnachten bei wem feiern?“), geschwister/funkstille. Tool-Titel bleiben „Was sagen?“-Intention.
- Eigene Meta-Description für konflikt/nachbarn/parkplatz-streit (0 Klicks auf Platz 6,9).
- Ratgeber nachbarn/zu-laut: FAQ „Was tun, wenn sich Nachbarn nebenan lautstark streiten?“
  (Anfrage mit 69 Impressionen; 110 und 116 016 aus der geprüften Liste).

**Nachmessen ab ca. 2026-12-15:** CTR der acht umbenannten Seiten gegen die Werte oben.
Offen: Methoden-Seiten (vier-ohren-modell, ich-botschaften, /methoden/) stehen auf Platz 56–87 für
Kopf-Begriffe – langfristig über Inhalt und Verweise, nicht über Titel lösbar.

### Nachtrag 2026-12-01 – „Gefunden, nicht indexiert“ (87 URLs)
Befund aus GSC: alle gelisteten URLs unter /konflikt/, nie gecrawlt („Letzter Crawl: N/A“). Interne Verlinkung ist
nicht das Problem (Tool-Seiten im Schnitt 12,4 eingehende interne Links, Ratgeber 6,9), Duplikat auch nicht
(~12 % gleiche Sätze zum Ratgeber, v. a. Krisen- und Anlaufstellen-Hinweise). Ursache sehr wahrscheinlich:
Sitemap-lastmod der Tool-Seiten stand auf 2026-08-03, obwohl sie am 2026-11-29 inhaltlich überarbeitet wurden –
Google sah keinen Anlass zum Crawlen.
- Neu `src/data/content-dates.js`: eine Datumsquelle für Sitemap, sichtbares „Stand“/„Aktualisiert am“ und
  dateModified. Überarbeitung 2026-11-29 zählt nur dort, wo sie Inhalt brachte (Tool-Seiten mit Anlaufstellen,
  alle Ratgeber mit eigenen Überschriften/Grundlage). Freunde-Tool-Seiten (keine Anlaufstellen) bleiben bei 2026-08-03.
- Nachmessen: GSC „Gefunden – zurzeit nicht indexiert“ ab ca. 2026-12-10.

---

## 2026-12-10 – Texte entkünstlichen (Humanizer) und css-what-Sicherheitsfix
**Stil-Audit:** neues `npm run audit:stil` (scripts/stil-audit.mjs, nur Bericht) zählt je Seite
„nicht X, sondern Y“-Kontraste, angekündigte Pointen („Genau deshalb“, „Wichtig ist“ …), Floskeln
und gehäufte Gedankenstriche. Vorher Ø 8,2 je 1.000 Wörter; Methoden Ø 14,0, Themen Ø 10,6.

**Überarbeitet** (16 Seiten mit den meisten GSC-Impressionen, Fakten/Nummern/Anlaufstellen unverändert,
Titel/Meta/Struktur unverändert, `updated` bewusst nicht erhöht – rein sprachlich):
Ratgeber nachbarn/zu-laut 16,7→3,8 · nachbarn/parkplatz-streit 6,9→3,1 · nachbarn/beschwert-sich-staendig 5,5→3,3 ·
freunde/sagt-immer-ab · kinder/ausgehzeiten 7,7→1,6 · kinder/zimmer-aufraeumen 4,8→1,6 · geschwister/funkstille 6,9→2,0 ·
geschwister/geld-geliehen · ex-partner/redet-schlecht-vor-kindern 3,9→2,0 · partner/waesche-liegen-lassen 14,5→3,0 ·
partner/keine-zeit 13,7→4,9 · partner/pinkeln-in-der-dusche 7,2→2,8 · eltern/mischt-sich-ein 12,4→3,6 ·
Methoden vier-ohren-modell 10,3→3,9 · ich-botschaften 12,7→3,2 · gewaltfreie-kommunikation 15,7→1,7 ·
Übersicht /methoden/ + Kurzbeschreibungen deeskalation-im-streit, schlagfertig-reagieren.
Nächste Kandidaten laut Audit: übrige Methoden (glasl, schlagfertig, drama-dreieck, grenzen-setzen, watzlawick),
Themen (passiv-aggressives-verhalten, streit-in-der-beziehung, ghosting, mental-load), weitere partner-/kollegen-Ratgeber.

**Sicherheit:** neue Advisories (2026-12-02) für css-what <8.1.0 (über astro → svgo → css-select, nur Build-Zeit).
svgo 4.1.0 pinnt css-what ^7, daher `overrides` css-select ^7.0.0 / css-what ^8.1.0; svgo mit Stil-Selektoren getestet,
Build grün, `npm audit` 0. Hinweis: /usr/local/bin/node erreicht auf diesem Mac kein Netz (Timeout), /opt/homebrew/bin/node
schon – npm-Befehle mit `PATH=/opt/homebrew/bin:$PATH` ausführen.

---

## 2026-12-30 – Voll-Audit (claude-seo, 10 Fach-Agenten), nur Analyse
**Gesamt 81/100** (Vor-Audit ~82; nicht direkt vergleichbar, andere Prüfer). Technik 90 · Inhalt 78 · On-Page 72 ·
Schema 89 · Ladezeit 97 (Lighthouse mobil, 6 Seiten, LCP ~1,0–1,3 s, CLS 0) · KI-Suche 63 · Bilder/Visuelles 76 · Sitemap 90.
Kein Critical. Keine neueren GSC-Daten als 01.12. (Export steht aus).

**Selbst nachgeprüft und bestätigt**
- Rechtsaussagen live in ratgeber/chef/zu-viel-druck (FAQ: „oft unwirksam“, „arbeitsrechtlich sehr angreifbar“, „juristisch kein
  betrieblicher Notfall“, „Ja. Kein Job ist ein Burnout wert.“) und chef/unfaire-behandlung (strafbar/AGG) – Verstoß gegen PRODUCT.md.
  validate-data.mjs fängt diese Wörter nicht.
- Fallbeispiele mit Vorname+Alter (47 Stellen, „Tobias“ 6×) und Überschriften wie „Was drei Familien geändert haben“ ohne Hinweis
  „ausgedacht“ – widerspricht „keine erfundenen Erfahrungsberichte“ auf Über uns.
- Partnerseiten (18) und escalation.js ohne 116 016 / 0800 1239900; Kinderseiten ohne 116 111 / 0800 111 0550.
- Cloudflare „Email Address Obfuscation“ aktiv: Feedback-mailto → /cdn-cgi/l/email-protection (404 ohne JS), Impressum zeigt
  ohne JS „[email protected]“. Fix: Schalter in Cloudflare (Scrape Shield) oder <!--email_off--> im Repo.
- Glossar „Mikromanagement“: sameAs zeigt auf den Computerspiel-Begriff (Q1639826) – entfernen. „Allparteilichkeit“: Wikidata-Item
  heißt „Unparteilichkeit“ – nur Wikipedia behalten.

**Weitere Befunde (Agenten, nicht einzeln nachgeprüft)**
- On-Page: „4-Ohren-Modell“ kommt im sichtbaren Text 0× vor; /methoden/ ist Linkliste statt Vergleichsartikel; 63/79 Ratgeber-Titel
  noch „Warum …“ (erst GSC-Export abwarten); Titelrollen bei nachbarn/beschwert-sich-staendig vertauscht; Anker „Zum Gesprächsplan“ generisch.
- KI-Suche: Crawler-Zugang 97; keine externen Erwähnungen gefunden; Marke kollidiert mit Schul-„Konfliktlotsen“ und
  rechtohnestreit.de/konfliktlotse – Abgrenzung auf Über uns/Glossar/Organization.description fehlt; „Kurz gesagt“ der 13 Methoden
  nur 22–34 Wörter ohne Definition; about nur 8/13 Methoden, 4/19 Themen; Quellen fehlen bei 5 Methoden, 14 Themen.
- Mobil: Sprungmarken landen unter Sticky-Header (scroll-margin-top fehlt außer Ratgeber/Glossar), Header bei 320–360 px breiter
  als der Bildschirm, „Üben“ fehlt mobil in der Navigation, Trainer-Feedback kann unter dem Fold liegen, Saisonbanner noch Weihnachten.
- Schema: nackte @id-Referenzen (isPartOf/publisher/worksFor/founder) auf Seiten, die den Knoten nicht definieren.
- Sitemap: Hub-lastmod kommt aus Git (8 Hubs stehen wegen Stil-Commit auf 10.12.); updated fehlt bei gewaltfreie-kommunikation,
  watzlawick-axiome, ghosting (29.11.) und ratgeber/nachbarn/zu-laut (01.12.).
- Technik: TLS 1.0/1.1 noch offen (Cloudflare Minimum TLS 1.2), www-Redirect über 2–3 Sprünge.
- Backlinks: belegt nur der eigene GitHub-Link (nofollow); Rest nicht messbar → GSC „Links“ und Bing-Backlinks exportieren.

**Korrektur zum Nachtrag 01.12.:** Veraltetes lastmod als Ursache der 87 nie gecrawlten /konflikt/-URLs ist nicht belegt
(nie gecrawlte URLs brauchen kein neues Datum). Wahrscheinlicher: geringer Crawl-Bedarf bei junger Domain.

---

## 2026-12-31 – Audit-Befunde beheben, Durchlauf 1 (Regelverstöße, Hilfetelefone, Mobil)
**Inhalt/Regeln**
- Rechtsaussagen entfernt: chef/zu-viel-druck (5 FAQ + Hilfe-Absatz), chef/unfaire-behandlung (Sicherheit, Hilfe, FAQ Vetternwirtschaft),
  chef/gehalt-abgelehnt, chef/mikromanagement, themen/mobbing-am-arbeitsplatz („strafbar“), themen/streit-per-whatsapp. Antworten verweisen
  jetzt auf Betriebsrat, Gewerkschaft, Beratung. „Sollte ich kündigen?“ ohne pauschales „Ja“.
- `validate-data.mjs`: neue Prüfung `checkLegal` (unwirksam, strafbar, AGG, §, Mietminderung, fristlos … – Fragen ausgenommen). Bricht den Build.
- Beispiele: Hinweis „Die Beispiele sind ausgedacht …“ auf allen 79 Ratgebern; 17 Überschriften, die Beispiele als geschehen darstellten,
  neutral formuliert; Über uns erklärt die Kennzeichnung.
- Hilfetelefone: `CrisisNotice` zeigt je Kategorie Nummern aus der geprüften Liste – partner und ex-partner: 116 016 / 0800 1239900;
  kinder: 116 111 / 0800 111 0550 (Tool- und Ratgeberseiten, ohne Zeitangaben).
- Glossar: sameAs „Mikromanagement“ entfernt (Computerspiel-Begriff), „Allparteilichkeit“ ohne Wikidata. Kleine Textfehler (um um, *Wirkung*,
  „Dieses Tool“ im Ratgeber) behoben.

**Mobil/Bedienung**
- Kopfleiste ≤520 px zweizeilig und nicht klebend: kein seitlicher Überlauf bei 320 px (gemessen: scrollWidth = 320), „Üben“ sichtbar,
  Suche mit 44 px Tippfläche. Global `scroll-padding-top` für Sprungmarken; Glossar-Offsets angepasst.
- Saison-Banner endet am 26.12. (`toDay`), Kopier-Knöpfe per `aria-describedby` unterscheidbar.
- E-Mail-Links in `<!--email_off-->` gesetzt (Impressum, Datenschutz, Kontakt, Feedback) – Cloudflare-Verschleierung greift dort nicht mehr.

**Daten:** `updated` gesetzt für die geänderten Chef-Seiten und zwei Themen (31.12.), nachgetragen für nachbarn/zu-laut (01.12.),
gewaltfreie-kommunikation, watzlawick-axiome, ghosting (29.11.).

**Offen (nächste Durchläufe):** Markenabgrenzung, „4-Ohren-Modell“, Kurzantworten der Methoden, Vergleichsartikel /methoden/, Schema-@id-Referenzen,
Trainer-Fokus, Quellen bei Themen. Nutzerseitig: Cloudflare TLS 1.2, GSC-Export, Erwähnungen von außen.

### Durchlauf 2 (31.12.) – KI-Suche, Marke, Schema
- Methoden: neues Feld `answer` (42–59 Wörter, Definition zuerst: wer, was, wozu) für alle 13 Methoden; „Kurz gesagt“ nutzt es,
  `summary` bleibt für Karten. Fakten nur aus den belegten `origin`-Feldern. Vier-Ohren-Seite nennt jetzt „4-Ohren-Modell“,
  „Vier-Seiten-Modell“ und „Kommunikationsquadrat“ im sichtbaren Text (Titel unverändert, GSC-Daten abwarten).
- Marke: Abschnitt „Der Name Konfliktlotse“ auf Über uns (Abgrenzung zu Schul-Konfliktlotsen, keine Beratungs-/Schlichtungsstelle),
  Glossarbegriff „Konfliktlotsen (Schule)“, Organization mit `alternateName`, `description`, `disambiguatingDescription`.
  Bewusst ohne Nennung von rechtohnestreit.de – Aussage über Dritte muss der Betreiber bestätigen.
- Schema: `websiteRef` trägt Typ/Name/URL (auf allen Seiten auflösbar), `publisher` statt nackter @id in WebApplication, Krisenseite und
  Person.worksFor, `founder` mit Typ und Name; `numberOfItems` in den ItemLists von /methoden/ und /themen/.

### Durchlauf 3 (31.12.) – Vergleichsartikel, Trainer, Skripte
- /methoden/ ist jetzt ein Vergleichsartikel: Titel „Konfliktlösung: 13 Methoden im Vergleich“, Kurzantwort, Tabelle (Herkunft, Kernidee,
  Einsatz – Herkunft nur aus belegten origin-Feldern), Situationsliste für alle 13 Methoden, Abschnitt „Wo Methoden nicht reichen“ mit Link
  auf Mediation und Hilfe in Krisen, vier Fragen. Kein neues FAQPage-Schema (bringt bei Google nichts mehr).
- Gesprächs-Trainer: nach der Antwort scrollt die Rückmeldung ins Bild, nach „Nächste Situation“ liegt der Fokus auf der neuen Situation
  (im Browser geprüft).
- Seiten-Skripte standen nach `</BaseLayout>` und landeten hinter `</html>`; jetzt im Layout (7 Seiten, Trainer/Suche/Kopieren getestet).
- Glossar-Kurzdefinitionen brechen nicht mehr bei „Marshall B.“ ab (`firstSentence`).
- Gemessen: Sprungmarke Ratgeber landet 19 px unter der Kopfleiste, Glossar 32 px unter der A–Z-Leiste; kein Überlauf bei 375 px.
- Live geprüft: Impressum zeigt die E-Mail-Adresse jetzt ohne JavaScript im Klartext.

### Durchlauf 4 (31.12.) – Linktexte, interne Links
- Ratgeber: Link im Hinweiskasten nennt jetzt den Gesprächsplan beim Namen („Gesprächsplan „Nachbar zu laut: So sprichst du es an““),
  Knöpfe mit beschreibendem `aria-label`; Ich-Botschaften-Übung verlinkt mit dem Titel des jeweiligen Gesprächsplans.
- Anlaufstellen-Kästen (Tool und Ratgeber) verlinken „Mediation einfach erklärt“, wenn dort Mediation, Schlichtung oder Schiedsstellen vorkommen.
- Inhaltsverzeichnisse: Tippfläche der Links vergrößert (Ratgeber, Methoden, Themen).
- Bewusst nicht geändert: Reihenfolge „Ursache, dann Lösung“ in den Ratgeber-Kurzantworten. Der Ratgeber beantwortet die Warum-Frage,
  der Gesprächsplan die Was-sage-ich-Frage; gleiche Antworten würden die beiden Seiten je Konflikt einander angleichen.
- Nicht geändert ohne Freigabe: Hilfetelefone für AT/CH (Frauenhelpline, Opferhilfe) – Nummern stehen nicht auf der geprüften Liste.

### Durchlauf 5 (31.12.) – Grundlage bei Themen
- 14 Themen-Artikel ohne eigene Quellen zeigen jetzt „Grundlage dieses Artikels“: keine Studien oder Statistiken, angewandte Methoden
  verlinkt, Quellen dort. Vorher per Skript geprüft: In diesen 14 Artikeln stehen keine Studien-, Prozent- oder Jahresangaben.
  Keine neuen Quellen erfunden.

### Durchlauf 6 (31.12.) – GFK-Schaubild mobil
- Eigene Hochformat-Grafik `gewaltfreie-kommunikation-mobil.svg` (360×420), per `<picture>` unter 600 px. Bei 375 px gemessen: 343 px breit,
  Schrift gut lesbar, kein Überlauf. `figure.mobile` steht jetzt für weitere Schaubilder bereit.

### Durchlauf 7 (31.12.) – Nachmessung durch vier Agenten und deren Befunde
**Nachmessung (Stand vor diesem Durchlauf, Einschätzungen der Agenten):** Inhalt 81 (30.12.: 78) · Suchintention 77 (72) ·
KI-Suche 76 (63) · Mobil-Darstellung 84 (76). Technik, Schema, Ladezeit nicht neu bewertet. Mit alten Werten für diese drei gewichtet ≈ 84.
Genannte Obergrenzen ohne Zutun des Betreibers: Inhalt ≈ 87–89, KI-Suche ≈ 83 (es fehlen Erwähnungen von außen, fachliche Prüfung, Profile).

**Behoben**
- Sicherheit: kinder/handyzeit riet bei sexuellen Bildern zum Sichern „als Beweis“. Jetzt: nichts weiterleiten, nichts löschen, Polizei sagt,
  wie mit Gerät und Inhalten umzugehen ist. Betreiber soll Formulierung mit polizei-beratung.de abgleichen.
- Rechts-/Zahlenaussagen: Mediation („Recht, vor Gericht zu gehen“), Mobbing (Arbeitslosengeld), chef/gehalt-abgelehnt (steuerlich, „5 % → 8–10 %“,
  „Chefs sind angewiesen“), chef/mikromanagement („fast immer“), vermieter/schimmel („Halbwissen“), kinder/respektloser-ton (Gehirn-Aussage ohne Quelle).
  `checkLegal` erkennt zusätzlich steuerlich, Arbeitslosengeld, Sperrzeit, „Recht, … Gericht“.
- Tool-H1 ohne Subjekt (25 Seiten, z. B. „Mischen sich ständig ein“) → feste Titel in `display-title.js`; Startseite nutzt sie ebenfalls.
- 51 Ratgeber-Kurzantworten nennen den Konflikt im ersten Satz (Reihenfolge Ursache → Lösung bleibt).
- Methoden/Themen: Hinweis „Das Beispiel ist ausgedacht“; Methoden ohne Wikipedia-Entität bekommen `about` mit Namen; `updated` 31.12. für alle 13.
- Hilfetelefone je Konflikt (`helpline`): TelefonSeelsorge bei chef/zu-viel-druck, Opfer-Telefon bei eltern/respektieren-grenzen-nicht und
  freunde/grenzen-nicht-respektiert.
- /methoden/: Article-Schema mit Autor und Datum, sichtbare Autorenzeile; WebSite mit alternateName; Glossar „Konfliktlotsen (Schule)“ mit Wikipedia.
- Nachbarn: Link zum Umweltbundesamt (URL geprüft, 200); Ratgeber-Inhaltsverzeichnis nennt „Weitere Schritte und Anlaufstellen“.
- Mobil: Trainer scrollt zur neuen Situation (gemessen: top 24 px, Fokus dort, Rückmeldung sichtbar), Glasl-Schaubild im Hochformat,
  Glossar-Sprungmarke 27 px unter der A–Z-Leiste (vorher 13 px verdeckt), Startseite ohne Überlauf bei 320 px, Trainer-Auswahl begrenzt,
  größere Tippflächen (FAQ, Inhaltsverzeichnis, Navigation), Weihnachtsthema auf der Startseite nur in der Saison.

**Offen – im Repo machbar:** Ratgeber-H1/Meta an „Ursache + was hilft“ angleichen (60 Seiten), Eifersucht-Plan aus beiden Sichten,
Vorlagen Lärmprotokoll und Mobbing-Tagebuch, Abschnitt „Druck durch den Ton“ bei chef/zu-viel-druck, Chef-Texte sprachlich überarbeiten,
„Fachliche Grundlage“ je Seite konkret, Schaubilder für weitere Methoden.
**Offen – Betreiber:** Quelle „Mediationsgesetz § 1“ behalten? · Hilfetelefone AT/CH freigeben · Erwähnungen von außen, echtes Profil (sameAs),
fachliche Prüfung durch eine reale Person · Cloudflare Minimum TLS 1.2 · neuer GSC-Export.
**Hinweis:** Rechner war stark ausgelastet (fremde Playwright-Läufe im Projekt „Soi 6 Runner“), Build dauerte 12 statt 1 Minute.

### Durchlauf 8 (31.12.) – Vorlagen, Eifersucht aus beiden Sichten
- Neue Druckvorlagen `/vorlagen/laermprotokoll/` und `/vorlagen/mobbing-tagebuch/` (239 Seiten). Tool-Seiten verlinken sie über
  `relatedConflicts`, Themen-Artikel über das neue Feld `relatedTopics` (Mobbing-Artikel). Sitemap-Liste und llms.txt ergänzt.
- partner/eifersucht: `scriptNotes` sagt je Formulierung, für wen sie gedacht ist; Kurzantwort nennt beide Sichten.
- chef/zu-viel-druck: neue Frage zu Druck durch den Ton, Verweis auf den Mobbing-Artikel (ist bereits als Thema verlinkt).
- Zurückgestellt bis zum GSC-Export: 60 Ratgeber-H1 an „Ursache + was hilft“ angleichen (Massenänderung an indexierten Seiten ohne Daten).

### Durchlauf 9 (31.12.) – Chef-Texte, zwei Schaubilder
- Chef-Ratgeber: zwölf harte oder unbelegte Formulierungen entschärft („Das perfide Spiel“, „Nein, niemals.“, „töten jegliche Motivation“,
  „Manche Arbeitgeber nutzen das systematisch aus“ …). H1 chef/mikromanagement neu: „Mikromanagement vom Chef: So gewinnst du Vertrauen
  und Freiraum zurück“. Offen: geschlechtsneutrale Formen statt „der Chef“ (50+ Stellen, von Hand).
- Schaubilder für Ich-Botschaften (vier Teile) und Harvard-Konzept (vier Prinzipien), je Quer- und Hochformat, im Browser geprüft.
  Damit haben 6 von 13 Methoden ein Bild.
