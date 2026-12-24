// K-10 Argumentationsbaukasten: Tests über viele seeds mit den echten Daten.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import streitfragenYaml from "../data/streitfragen.yaml?raw";
import texteYaml from "../data/baukasten-texte.yaml?raw";
import reihenYaml from "../data/reihen.yaml?raw";
import vergleicheYaml from "../data/vergleiche.yaml?raw";
import {
  check,
  describe,
  generate,
  kategorie,
  reihung,
  steigt,
  sortenVon,
  reason,
  solution,
  wrong,
  type Modus,
  type Props,
  type Streitfrage,
} from "./Argumentbaukasten.ts";

const streitfragen = parse(streitfragenYaml) as Streitfrage[];
const texte = parse(texteYaml) as Props["texte"];
const props = (modus: Modus, extra: Partial<Props> = {}): Props => ({ modus, streitfragen, texte, ...extra });
const seeds = Array.from({ length: 300 }, (_, i) => i + 1);

test("jede Streitfrage hat je Seite zwei Begründungen mit eigenem Beispiel und mehrere Störer", () => {
  for (const f of streitfragen) {
    for (const seite of ["pro", "contra"]) {
      const begr = f.bausteine.filter((b) => b.typ === "begruendung" && b.seite === seite);
      expect(begr.length, f.id).toBeGreaterThanOrEqual(2);
      for (const b of begr)
        expect(
          f.bausteine.filter((x) => kategorie(x.typ) === "beispiel" && x.argumentId === b.argumentId),
        ).toHaveLength(1);
    }
    expect(f.bausteine.filter((b) => b.typ === "stoerer").length).toBeGreaterThanOrEqual(2);
  }
});

for (const modus of ["stecken", "waage", "pruefen", "sortieren"] as const) {
  test(`${modus}: Lösung besteht, falsche Antwort fällt durch und bekommt eine Meldung`, () => {
    for (const seed of seeds) {
      for (const extra of [
        {},
        { seiteVorgeben: true, mitStoerer: true },
        { typen: "begruendung,stoerer" },
        { typen: "these,begruendung,beispiel,beleg" },
      ]) {
        const p = props(modus, extra);
        const task = generate(seed, p);
        expect(task).toEqual(generate(seed, p));
        expect(new Set(task.karten.map((b) => b.id)).size).toBe(task.karten.length);
        expect(check(task, solution(task)), `seed ${seed}`).toBe(true);
        expect(check(task, wrong(task))).toBe(false);
        expect(reason(task, wrong(task), p)).toBeTruthy();
        expect(describe(task, p).task).not.toContain("{");
      }
    }
  });
}

test("stecken: jedes passende Argument gilt, auch das der Gegenseite, wenn keine Seite vorgegeben ist", () => {
  for (const seed of seeds) {
    const task = generate(seed, props("stecken"));
    for (const seite of ["pro", "contra"]) {
      const begr = task.karten.find((b) => b.typ === "begruendung" && b.seite === seite)!;
      const bsp = task.karten.find((b) => kategorie(b.typ) === "beispiel" && b.argumentId === begr.argumentId)!;
      expect(check(task, { these: `these-${seite}`, begruendung: begr.id, beispiel: bsp.id })).toBe(true);
    }
  }
});

test("pruefen: genau ein Teil passt nicht, und jede Stelle kommt vor", () => {
  const fehler = new Set<string>();
  for (const seed of seeds) {
    const task = generate(seed, props("pruefen"));
    const { these, begruendung, beispiel } = task.belegt!;
    const passt = [
      these.typ === "these",
      begruendung.typ === "begruendung" && begruendung.seite === task.seite,
      kategorie(beispiel.typ) === "beispiel" && beispiel.argumentId === begruendung.argumentId,
    ];
    expect(passt[["these", "begruendung", "beispiel"].indexOf(task.fehler!)]).toBe(false);
    fehler.add(task.fehler!);
  }
  expect([...fehler].sort()).toEqual(["begruendung", "beispiel", "these"]);
});

test("sortieren: jeder Typ kommt vor, und die Lösung verteilt sich nicht nach der Position", () => {
  const erster: Record<string, number> = {};
  for (const seed of seeds) {
    const task = generate(seed, props("sortieren"));
    for (const typ of task.typen!) expect(task.karten.some((b) => sortenVon(task.typen, b.typ) === typ)).toBe(true);
    const k = kategorie(task.karten[0]!.typ);
    erster[k] = (erster[k] ?? 0) + 1;
  }
  for (const n of Object.values(erster)) expect(n / seeds.length).toBeLessThan(0.5);
});

test("sortieren mit Beleg: Ein Beleg ist kein Beispiel", () => {
  for (const seed of seeds) {
    const task = generate(seed, props("sortieren", { typen: "these,begruendung,beispiel,beleg" }));
    const beleg = task.karten.find((b) => b.typ === "beleg")!;
    expect(check(task, { ...solution(task), [beleg.id]: "beispiel" })).toBe(false);
  }
});

test("zirkel: Die Meldung sagt, dass sich der Satz im Kreis dreht", () => {
  const p = props("stecken", { mitStoerer: true, seiteVorgeben: true });
  for (const seed of seeds) {
    const task = generate(seed, p);
    const z = task.karten.find((b) => b.art === "zirkel")!;
    const antwort = { ...solution(task), begruendung: z.id };
    expect(reason(task, antwort, p)).toContain("im Kreis");
  }
});

const reihen = parse(reihenYaml) as Streitfrage[];
const paare = parse(vergleicheYaml) as NonNullable<Props["paare"]>;

test("vergleichen: jedes Paar unterscheidet sich eindeutig, und jedes kommt dran", () => {
  for (const stufe of ["leicht", "stark"]) {
    const p = props("vergleichen", { paare, stufe });
    const gesehen = new Set<string>();
    for (const seed of seeds) {
      const task = generate(seed, p);
      gesehen.add(task.frage);
      expect(paare.find((x) => x.id === task.frage)?.stufe).toBe(stufe);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), p)).toBeTruthy();
      expect(describe(task, p).task).not.toContain("{");
    }
    expect(gesehen.size).toBe(paare.filter((x) => x.stufe === stufe).length);
  }
});

test("vergleichen: die stärkere Karte steht oben und unten gleich oft", () => {
  let oben = 0;
  for (const seed of seeds) {
    const task = generate(seed, props("vergleichen", { paare }));
    if (task.karten[0]!.id === task.staerker) oben++;
  }
  expect(oben / seeds.length).toBeGreaterThan(0.4);
  expect(oben / seeds.length).toBeLessThan(0.6);
});

test("ordnen: nie schon richtig vorgelegt, jedes steigende Ordnen gilt, gleiche Gewichte dürfen tauschen", () => {
  for (const anzahl of [3, 4]) {
    const p = props("ordnen", { streitfragen: reihen, anzahl });
    for (const seed of seeds) {
      const task = generate(seed, p);
      expect(task.karten).toHaveLength(anzahl);
      expect(steigt(task.karten)).toBe(false);
      const loesung = solution(task);
      expect(check(task, loesung)).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), p)).toContain("wiegt schwerer");
      expect(describe(task, p).task).not.toContain("{");
      const reihe = reihung(task, loesung);
      reihe.forEach((b, i) => {
        const n = reihe[i + 1];
        if (n !== undefined && n.gewicht === b.gewicht)
          expect(check(task, { ...loesung, [i + 1]: n.id, [i + 2]: b.id })).toBe(true);
      });
    }
  }
});

test("entkraeften: nur die passende Entkräftung und ein eigenes Argument gelten", () => {
  const p = props("entkraeften");
  const seiten = new Set<string>();
  for (const seed of seeds) {
    const task = generate(seed, p);
    seiten.add(task.seite!);
    expect(check(task, solution(task))).toBe(true);
    expect(describe(task, p).task).not.toContain("{");
    // jedes eigene Argument zählt
    for (const b of task.karten.filter((x) => x.typ === "begruendung" && x.seite === task.seite))
      expect(check(task, { ...solution(task), eigenes: b.id })).toBe(true);
    for (const b of task.karten.filter((x) => x.id !== solution(task)["entkraeftung"])) {
      const antwort = { ...solution(task), entkraeftung: b.id };
      expect(check(task, antwort)).toBe(false);
      expect(reason(task, antwort, p)).toBeTruthy();
    }
  }
  expect([...seiten].sort()).toEqual(["contra", "pro"]);
});

test("jede Reihe hat jedes Gewicht und nur eine Seite", () => {
  for (const f of reihen) {
    expect(new Set(f.bausteine.map((b) => b.seite)).size, f.id).toBe(1);
    expect(new Set(f.bausteine.map((b) => b.gewicht)), f.id).toEqual(new Set([1, 2, 3]));
  }
});
