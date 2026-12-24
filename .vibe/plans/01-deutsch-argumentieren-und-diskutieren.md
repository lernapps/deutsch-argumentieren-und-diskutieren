---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 4 }
---

# Plan: deutsch-argumentieren-und-diskutieren, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Kinder bauen Argumente aus These, Begründung und Beispiel oder Beleg, gewichten und ordnen sie, antworten auf
Gegenargumente und schreiben einen Leserbrief und einen Diskussionsbeitrag.

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer`, Format 2, `subject: deutsch`: Jede Seite erklärt erst und übt dann (Auftrag, Issue #1498).
- K-10 und Gespraechsszene aus E08 (work @d0c5522) kopieren; K-09 bleibt getrennt (Orchestrator, Checkpoint Recherche).
- Zirkelbegründung = Störer-Art `zirkel` (Orchestrator).
- Diskussionsbeitrag aufschreiben oder laut sagen, keine Aufnahme (Orchestrator).
- Sachlicher Brief: eigene Wiederholung mit den Begriffen aus E20 (Orchestrator).
- Keine Geschichte, die durch die App läuft: Jede Übung nennt Anlass und Gegenüber (guess).
- `scope` in app.yaml und je Seite, weil die App offene Aufgaben hat.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

Bausteine je Kapitel (Karte, Richtstufe 7/8):

| Kapitel | Seiten | Baustein, Strang |
|---|---|---|
| argument | das-brauchst-du (recap: schriftlich-stellung-nehmen), beleg, pruefen | argument-aufbauen, schreiben |
| ordnen | gewicht, steigern | argumente-ordnen, schreiben |
| leserbrief | das-brauchst-du (recap: formeller-brief), aufbau, pruefen, eigener-brief | leserbrief, schreiben |
| diskussion | das-brauchst-du (recap: gespraechsregeln, aktiv-zuhoeren, meinung-begruenden-muendlich), vorbereiten, entkraeften, beitrag | diskussion-fuehren, sprechen-zuhoeren |

Wie Kinder dorthin kommen, und welchen Fehler die Rückmeldung fängt:

- argument-aufbauen: Typen unterscheiden, stecken, prüfen, selbst schreiben. Fehler: Zirkel, Beispiel passt nicht, Beleg und Beispiel verwechselt.
- argumente-ordnen: drei Fragen (Wie viele? Wie schwer? Belegt?), vergleichen, ordnen, überleiten. Fehler: stärkstes zuerst, „klingt lustig“ statt Gewicht.
- leserbrief: Teile zuordnen, fremden Brief prüfen, eigenen planen und schreiben. Fehler: Bezug fehlt, Ton unsachlich, Schluss ohne Forderung.
- diskussion-fuehren: beide Seiten sammeln, entkräften, Szene lesen, Beitrag bauen. Fehler: anderes Gegenargument beantwortet, nur wiederholt.

Umfang: Nicht dabei sind Erörterung, Gliederung, Kommentar, Debatte und Diskussionsleitung (E29), Überzeugen und
Überreden (E08), Nachricht und Kommentar der Zeitung (E25). Nur Deutsch.

Quellen: Lernlandkarte Deutsch (lernapps.net/apps/map/deutsch.json, gelesen), Issue #1498 und Regeln aus dem Spiegel
lernapps/app-templates konzepte/deutsch @04fea0b, K-10. Artikel, Leserbriefe, Gespräche und Belege sind für die App
erfunden (CC BY 4.0).

Prüfungen am Ende: Ganze-App-Prüfung durch einen Prüfer in der Rolle eines Kindes, Fachprüfung Deutsch, danach
Fable-Prüfer; die ersten beiden haben nachgeprüft. Sie ersetzen die Briefe aus `lernapps-learner-check` (mein
Auftrag an die Prüfer war anders formuliert). Offen bleiben: Sortieraufgabe der Vorlage am Handy sehr schmal;
Wiederholungsseiten zeigen IDs statt Titel als Link; Rückmeldungen beim Prüfen und bei der Gesprächsszene sind
Prüffragen, keine Lösungserklärung. Die letzten Änderungen nach der Nachprüfung hat niemand mehr geprüft.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator an Stelle des Creators: Ja zu allen vier Punkten. Weiter mit dem Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: aus Issue #1498: Argumente bauen, ordnen, Leserbrief, Diskussion (siehe Goal).
- Learners: aus Issue: Deutsch als Muttersprache, Richtstufe 7/8; Vorwissen These, Begründung, Beispiel aus E08.
- Model and focus: Apps der Welle 1 und E08; Schwerpunkt Übungen.
- Hurdles: aus Issue: Zirkelbegründung, unpassendes Beispiel, falsche Antwort auf ein Gegenargument, nur wiederholen.
- Content: Claude schreibt, aus Issue und Karte; kein eigenes Material.
- Amount: 4 Kapitel, 4 Bausteine, alles in der ersten Fassung.
- Languages: nur Deutsch (Regeln des Epics).
- Look and feel: ruhig wie die anderen Explainer des Epics (guess).
- Terms: Argument, These, Begründung, Beispiel, Beleg, Gegenargument, Entkräftung, Waage, Argumentationsbaukasten.
- Finding the app: „argumentieren Deutsch“, „Leserbrief schreiben“, „Argumente ordnen“, „Diskussion führen“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ok zum Plan, auch zu vergleichen. In späteren Runden sind beide Argumente stark, erst die drei Fragen entscheiden; offensichtlich schwache Paare nur in der ersten Runde. Weiter mit der Musterseite.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->

Muster je Kompetenz:

| Muster | Komponente oder Block | Fest | Variiert |
|---|---|---|---|
| Typ wählen (These, Begründung, Beispiel, Beleg) | Argumentbaukasten `sortieren` | Daten | Streitfrage, Sätze |
| Argument stecken | Argumentbaukasten `stecken` | Slots | Streitfrage, Bausteine |
| Fehler im Argument finden | Argumentbaukasten `pruefen` | Slots | Fehlerart (auch Zirkel) |
| Stärkeres Argument wählen | Argumentbaukasten `vergleichen` (neu) | drei Fragen | Paar |
| Steigernd ordnen | Argumentbaukasten `ordnen` (neu) | Regel: Gewicht fällt nicht | 3 Argumente |
| Waage beider Seiten | Argumentbaukasten `waage` | Waage mit Gewichten | Argumente |
| Gegenargument entkräften | Argumentbaukasten `entkraeften` (neu) | 2 Slots | Streitfrage |
| Gesprächsszene lesen | Gespraechsszene `finden` | Szene | Reihenfolge |
| Brief und Szene verstehen, Überleitungen | Fragen der Runtime | ganz | nichts |
| Selbst schreiben | open-task mit Checkliste und Muster | ganz | nichts |

Daten: `streitfragen.yaml` (Baukasten; Felder `gewicht`, `warum`, Typen `beleg`, `gegenargument`, `entkraeftung`),
`leserbrief-fragen.yaml`, `baukasten-texte.yaml`, `szenen-diskussion.yaml`, `gespraech-texte.yaml`.

Jede Seite: kurze Frage zum Einstieg, Regel mit Beispiel und Gegenbeispiel, Übungen von leicht zu schwer. Jedes
Kapitel endet mit einer offenen Aufgabe. Die App prüft keine freien Texte; das macht das Kind mit Checkliste und
Muster. Absurde Sätze nur in generierten Aufgaben, etwa eine Streitfrage von sieben. Selbsteinschätzung je Kapitel.

Je Seite (Einstieg → Wechsel → Ergebnis; keine durchgehende Geschichte):

- argument/beleg: Zoo-Frage raten → Tabelle, sortieren, stecken → eigenen Beleg benennen.
- argument/pruefen: kaputtes Argument raten → prüfen, Fragen → eigenes Argument schreiben.
- ordnen/gewicht: „Was wiegt mehr?“ → drei Fragen, vergleichen, Waage → Urteil begründen.
- ordnen/steigern: zwei Reihenfolgen vergleichen → ordnen, Überleitungen → kurzer Text aus drei Argumenten.
- leserbrief/aufbau: Zuschrift ohne Bezug → Teile, Zuordnen → Bauplan im Kopf.
- leserbrief/pruefen: fremder Brief → Mängel finden → Satz verbessern.
- leserbrief/eigener-brief: Artikel lesen → Position, stecken, ordnen → eigener Leserbrief.
- diskussion/vorbereiten: „Was sagt die Gegenseite?“ → Waage, Fragen → Stichwortzettel.
- diskussion/entkraeften: schwache Antwort raten → entkraeften → eigene Entkräftung.
- diskussion/beitrag: Szene lesen → finden, drei Schritte → eigener Beitrag.

Neues Kapitel: Ordner mit chapter.yaml, in app.yaml eintragen; neue Streitfragen nur in `streitfragen.yaml`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite argument/beleg bauen: Argumentbaukasten und Gespraechsszene aus E08 kopieren, Beleg und zirkel ergänzen, Daten, Seite mit Übungen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen diesem Muster. Gegenseite in jedem Kapitel üben; Fehlerzahl erst nach dem ersten Prüfen.
- [x] argument: Wiederholung und Seite pruefen mit offener Aufgabe
- [x] ordnen: Modi vergleichen und ordnen, Seiten gewicht und steigern
- [x] leserbrief: Wiederholung, aufbau, pruefen, eigener-brief
- [x] diskussion: Modus entkraeften, Wiederholung, vorbereiten, entkraeften, beitrag
- [x] Selbsteinschätzung je Kapitel
- [x] Zwei Prüfer (Kind, fachlich), dann Fable-Prüfer, Funde beheben, beide Prüfer nachprüfen
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Commit; vom Creator freigegeben und nach `main` gemergt (PR #1). Zum Zeitpunkt dieser Rückschau wartet der
Veröffentlichungslauf noch auf einen Runner. Checkpoints Recherche, Plan, Musterseite und Veröffentlichen passiert.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Eine, über den Orchestrator weitergegeben: Freigabe zum Veröffentlichen. Die übrigen Checkpoints hat der
Orchestrator beantwortet.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

- Keine durchlaufende Geschichte; jede Übung nennt Anlass und Gegenüber.
- Die Briefe für die Prüfer selbst formuliert statt aus `lernapps-learner-check` übernommen.
- Rückmeldungen beim Prüfen als Prüffragen, damit sie die Lösung nicht verraten.
- Die CI erst am Ende geprüft; sie war seit mehreren Commits rot, obwohl die lokalen Prüfungen bestanden meldeten.
