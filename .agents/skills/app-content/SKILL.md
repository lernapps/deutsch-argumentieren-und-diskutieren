---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Lernlandkarte Deutsch (lernapps.net/apps/map/deutsch.json), Richtstufe 7/8, Auftrag lernapps/apps#1498. Kein
Lehrplan eines Landes. Titel und Texte nennen keine Klassenstufe.

## Competencies

Einheiten-App (`subject: deutsch`), jede Seite ein Strang:

- argument (schreiben): „Ich kann ein Argument aus Behauptung (These), Begründung und Beispiel aufbauen.“
  `argument-aufbauen`: argument/beleg, argument/pruefen; Wiederholung argument/das-brauchst-du.
- ordnen (schreiben): `argumente-ordnen`: ordnen/gewicht, ordnen/steigern.
- leserbrief (schreiben): `leserbrief`: leserbrief/aufbau, pruefen, eigener-brief; Wiederholung davor.
- diskussion (sprechen-zuhoeren): `diskussion-fuehren`: diskussion/vorbereiten, entkraeften, beitrag; Wiederholung davor.

## Content structure

Lernseite (Epic lernapps/apps#488, Nachtrag 7), in dieser Reihenfolge:

1. `text` ohne Abschnitt: knüpft an die vorige Seite an und sagt an einer Lage aus dem Alltag, wozu die Seite da ist.
2. `einstieg`: ein abgedruckter Fund (ausgedacht) mit einer Frage, an der das Kind selbst etwas bemerkt.
3. `regel`: eine zusammenhängende Erklärung genau dieses Funds, ein fetter „Merke“-Satz, höchstens eine Tabelle als
   Werkzeug, Definitionskarten nur für neue Fachwörter. Keine zweite Box mit demselben Inhalt.
4. `uebung`: geschlossene Aufgaben von leicht zu schwer.
5. `selbst`: eine `open-task` mit Adressat und abgedrucktem Material, die mehr verlangt als die Übungen (Transfer,
   Unterscheiden, Urteil); 3 bis 4 Punkte nennen den Inhalt an diesem Material; die Musterlösung erfüllt sie.

Wiederholungsseite: ein Wozu-Satz, `recapTitles`, kurz. Etwa 350 Wörter Lesetext je Seite, Material nicht gezählt.

## Terminology

„du“. These („Was meine ich?“), Begründung („Warum?“), Beispiel (erzählt einen Fall) oder Beleg (sagt, woher man es
weiß: Zählung, Befragung, Schriftstück, Fachperson; Begründungen nennen nie eine Quelle), Argument, Zirkel (die Begründung wiederholt nur die These), Waage, Argumentationsbaukasten,
Gegenargument, Entkräftung. Überredung wird nur wiederholt (E08).

## Exercise patterns

- Baukasten (`Argumentbaukasten`, K-10): `sortieren` (mit `beleg`), `stecken`, `pruefen`, `waage`, `vergleichen`,
  `ordnen`, `entkraeften`. Daten `src/data/streitfragen.yaml`, Texte `baukasten-texte.yaml`. Je Argument genau ein
  Beispiel oder Beleg; je Seite mindestens zwei Argumente.
- `Gespraechsszene` (Kopie aus E08): `finden` in diskussion/entkraeften (`szenen-antwort`, `arten-antwort`) und
  beitrag (`szenen-stoert`, `arten-stoert`), `weiter` in beitrag (`szenen-beitrag`). Texte `texte-stoert`,
  `texte-antwort`. Weitere Daten des Baukastens: `vergleiche.yaml` (vergleichen), `reihen.yaml` (ordnen; gewicht
  3, 2, 1). Die Beispielantworten (`examples`) gelten für seed 1 und ändern sich, wenn Daten dazukommen.
- Die Sortieraufgabe (`ordering`) wird auf dem Handy sehr schmal: nur kurze Einträge.
- Fragen der Runtime (single-choice usw.): die richtige Option wechselt den Platz; Ablenker aus demselben Satz.
- `open-task`: Lage mit Adressat und Material, Checkliste mit Inhalt statt Form (auch bei Abwägungen: beide
  Entscheidungen gelten, wenn die Gegenseite bedacht ist). Vorbild: die Seiten dieser App.

## Rules for exercise data

- `szenen-beitrag.yaml`: Die Komponente wertet immer den ersten Satz und den ersten Grund als richtig. Der Test
  `Gespraechsszene.test.ts` hat je Szene ein Kernwort des richtigen Satzes; neue Szene → Kernwort eintragen.
  Alle drei Gründe sind gleich gebaut.
- `reihen.yaml`: Alle Argumente einer Reihe sind ähnlich lang; auch leichte nennen manchmal eine Quelle; keine
  Abschwächwörter („vielleicht“, „ein wenig“) nur bei den leichten.
- Gewichten: `vergleichen` (zwei) und `og-drei` (drei). Die Waage des Baukastens steht nur auf
  diskussion/vorbereiten (Pro oder Contra).

## Figures

Keine Bilder; höchstens eine Tabelle je Seite als Werkzeug.

## Sources

Karte, Issue, Beschreibung K-10 (lernapps/app-templates, Branch konzepte/deutsch). Alle Personen, Zahlen, Artikel
und Fachleute sind erfunden und so formuliert, dass sie keine Tatsachen über die Welt behaupten. Lizenz CC BY 4.0.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml`, in `app.yaml` eintragen.
2. Seiten nach „Content structure“, der rote Faden zur Seite davor zuerst; Streitfragen nur in `streitfragen.yaml`.
3. 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie Skill
   `lernapps-explainer-self-assessment` sagt.
4. `npx vp test`, `npx vp build`, `npx --no -- lernapps check`, commit.

## Rules learned from mistakes

- Der richtige Eintrag einer Datenliste stand nicht an erster Stelle: Nach jeder Änderung jede Szene einzeln lesen.
- Die Erklärung beantwortet den Fund, verrät aber keine spätere Übung (leserbrief/pruefen: Mikas Mängel).
- Die richtige Option ist nicht die längste.
- Neue Datenzeilen verschieben, welche Aufgabe seed 1 zeigt: `examples` neu berechnen.
