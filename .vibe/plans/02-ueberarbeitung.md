---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners can do after this increment. -->

Jede Lernseite sagt, wozu sie da ist, erklärt einen Fund zusammenhängend und endet mit einer offenen Aufgabe, die man am Inhalt prüfen kann (Nachtrag 7 der Epic-Regeln).

## Key decisions

<!-- One line each: decision and reason. Your own choice without the creator: mark "(guess)". -->

- Branch `ueberarbeitung` statt `increment/02-…`: Auftrag des Orchestrators.
- Keine neuen Kapitel, Bausteine oder Komponenten; Übungsdaten und geschlossene Aufgaben bleiben weitgehend.
- Weiter keine durchlaufende Geschichte; jede Seite knüpft im ersten Absatz an die vorige an.

## Notes

<!-- New competencies by chapter (ids of the strand), didactic approach, scope, sources and licences, open questions. -->

Keine neuen Kompetenzen. Quellen wie in der ersten Fassung (Lernlandkarte, Issue #1498, K-10) und Nachtrag 7; alle
Lagen, Briefe, Zahlen und Personen sind erfunden. Umfang unverändert (drin und draußen wie in der ersten Fassung). Weg je Baustein unverändert; neu ist die Seitenfolge
aus „Content method“. Vorbild: Kapitel „Wandel“ in lernapps/deutsch-sprache-und-wirkung.

Bestand: 10 Lernseiten werden umgebaut (kein Anschluss und Wozu, Ratefrage statt Fund, Karte, Text, Tabelle und
„Typischer Fehler“ doppelt, Checklisten prüfen die Form); 3 Wiederholungen bekommen nur einen Wozu-Satz.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: keine neuen Kompetenzen, keine neuen Fakten; Inhaltsleitfaden deckt alles) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art Inhalt: gleiche Blöcke und Übungen) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator an Stelle des Creators: Ja zu Recherche und Plan. Gewicht-Aufgabe: beide Entscheidungen gelten, wenn begründet; die Folge für die zwei muss bedacht sein.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

- Umfang und Art: Auftrag des Orchestrators, Überarbeitung nach Nachtrag 7 (Creator).

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: keine neue Komponente oder Übungsart) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan, weiter bis Fertig ohne Zwischenstopp.

### Content method

<!-- One line each: the guide's patterns, figures and components used, and where; anything new, what it does and
cannot. Something new goes into the guide in the slice that adds it. -->

Je Lernseite: Anschluss und Wozu (Text) → Fund (abgedruckte Lage mit Frage) → eine Erklärung als Fließtext mit einem
fetten Merksatz, höchstens eine Tabelle als Werkzeug, Karten nur für neue Fachwörter, keine Box „Typischer Fehler“ →
die bisherigen Übungen → eine offene Aufgabe mit Adressat, Material, 3–4 inhaltlichen Punkten und Musterlösung.

| Seite | Fund | offene Aufgabe |
|---|---|---|
| argument/beleg | zwei Nachrichten an die Schulleitung, nur der letzte Satz ist anders | Rückfrage der Schulleitung: aus vier Notizen den Beleg wählen, andere verwerfen |
| argument/pruefen | zwei Wortmeldungen, beide klingen gut und halten nicht | Rückmeldung zu einem Entwurf: Zirkel, unpassender Beleg, neu schreiben |
| ordnen/gewicht | drei wahre Gründe an die Bürgermeisterin | Geld für nur ein Vorhaben: viele und kleine Folge gegen wenige und große |
| ordnen/steigern | dieselbe Rede in zwei Reihenfolgen | eine falsch gebaute Nachricht an den Klassenlehrer umbauen |
| leserbrief/aufbau | Zuschrift, mit der die Redaktion nichts anfangen kann | zu einem Artikel Anfang und Appell schreiben |
| leserbrief/pruefen | Mikas Brief, den die Zeitung nicht druckt | Rückmeldung zu einem zweiten Brief mit anderen Fehlern |
| leserbrief/eigener-brief | Artikel, zu dem zwei Seiten etwas wollen | ganzer Leserbrief aus Artikel und Notizen |
| diskussion/vorbereiten | gute Gründe, beim ersten Widerspruch stumm | Stichwortzettel aus drei Nachrichten, stärksten Einwand wählen |
| diskussion/entkraeften | lauter wiederholen gegen lösen | Einwand mit Material entkräften und sagen, was das Material nicht zeigt |
| diskussion/beitrag | zwei Antworten, nur eine hat zugehört | Beitrag in einer abgedruckten Szene: aufgreifen, anknüpfen, antworten |
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Bot-PR #3 mit dem Tooling-Update ist offen; Auftrag: Bot-PRs liegen lassen) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] argument: beleg und pruefen nach Nachtrag 7, Wiederholung (ich selbst)
- [x] ordnen: gewicht und steigern nach Nachtrag 7 (ich selbst)
- [x] leserbrief: aufbau, pruefen, eigener-brief nach Nachtrag 7, Wiederholung (ich selbst)
- [x] diskussion: vorbereiten, entkraeften, beitrag nach Nachtrag 7, Wiederholung (ich selbst)
<!-- tasks: slices (4 added): one per competency, as written in Plan -->
- [x] (skipped: der Fable-Prüfer hat alle 13 Seiten in der Rolle Lernende und fachlich geprüft (Auftrag des Orchestrators)) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: wie oben: Fable-Prüfer) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: wie oben: Fable-Prüfer) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: nach dem Ja ohne weiteren Zwischenstopp bis Fertig bauen.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Creator, stehendes Ja über den Orchestrator: darf live gehen, wenn schlüssig. Orchestrator: Gemergt (PR #4).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Katalogeintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Eintrag unverändert) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: Gemergt (PR #4). Leg noch Checkpoint und Rückschau als kleinen PR an, dann bist du fertig.
- [x] (skipped: Plan geht über diesen kleinen PR nach main) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Commit; Recherche, Plan und Veröffentlichen bestätigt, PR #4 nach `main` gemergt. Der Lauf `Pages` für den Merge war
erfolgreich, die neue Fassung ist unter der Adresse der App zu sehen.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Zwei Nachrichten über den Orchestrator: Meldung zum Merge und Auftrag für diesen Abschluss-PR.

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->

- Kinder- und Fachprüfung durch den einen Fable-Prüfer ersetzt (Auftrag nennt nur ihn).
- Tooling-Update ausgelassen, weil dafür der Bot-PR #3 offen ist.
- Offen aus der Prüfung: Gegenseite und Überreden hängen auf argument/pruefen lose am Fund; der Fund auf ordnen/gewicht
  zeigt nur zwei der drei Fragen; einige „beste“ Beiträge in szenen-beitrag greifen den Einwand nicht auf und zwei
  falsche Gründe dort sind wenig glaubhaft. Die Korrekturen nach der Prüfung hat niemand erneut geprüft.
