// Herkunft: nach dem Test in lernapps/deutsch-miteinander-sprechen-und-ueberzeugen (work, d0c5522), mit den Daten
// dieser App.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import {
  check,
  describe,
  generate,
  reason,
  solution,
  wrong,
  type Props,
  type Regel,
  type Szene,
  type Texte,
} from "./Gespraechsszene.ts";
import stoertYaml from "../data/szenen-stoert.yaml?raw";
import stoertArtenYaml from "../data/arten-stoert.yaml?raw";
import antwortYaml from "../data/szenen-antwort.yaml?raw";
import antwortArtenYaml from "../data/arten-antwort.yaml?raw";
import weiterYaml from "../data/szenen-beitrag.yaml?raw";
import texteYaml from "../data/texte-stoert.yaml?raw";

const texte = parse(texteYaml) as Texte[];
const finden = [
  [parse(stoertYaml) as Szene[], parse(stoertArtenYaml) as Regel[]],
  [parse(antwortYaml) as Szene[], parse(antwortArtenYaml) as Regel[]],
] as const;

test("finden: Lösung besteht, falsche Antwort bekommt eine Meldung ohne die Lösung", () => {
  for (const [szenen, regeln] of finden) {
    const props: Props = { modus: "finden", szenen, regeln, texte };
    for (let seed = 1; seed <= 100; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      const s = szenen.find((x) => x.id === task.szene)!;
      expect(reason(task, wrong(task), props)).not.toContain(s.zeilen[s.zeile! - 1]!.text);
      expect(describe(task, props).task).toContain(s.zeilen[0]!.text);
    }
  }
});

test("finden: jede Szene kommt dran, die Zeile steht an wechselnder Stelle, jede Art kommt gleich oft vor", () => {
  for (const [szenen, regeln] of finden) {
    const props: Props = { modus: "finden", szenen, regeln, texte };
    expect(new Set(szenen.map((_, i) => generate(i + 1, props).szene)).size).toBe(szenen.length);
    expect(new Set(szenen.map((s) => s.zeile)).size).toBeGreaterThanOrEqual(3);
    for (const r of regeln) expect(szenen.filter((s) => s.regel === r.id)).toHaveLength(szenen.length / regeln.length);
    for (const s of szenen) expect(s.zeilen).toHaveLength(4);
  }
});

test("weiter: drei Sätze und Gründe, der richtige Satz ist selten der längste, die Gründe wiederholen sich nicht", () => {
  const szenen = parse(weiterYaml) as Szene[];
  const props: Props = { modus: "weiter", szenen, texte };
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
  for (const s of szenen) {
    expect(s.saetze).toHaveLength(3);
    expect(s.gruende).toHaveLength(3);
  }
  const laengste = szenen.filter((s) => s.saetze![0]!.length === Math.max(...s.saetze!.map((x) => x.length)));
  expect(laengste.length).toBeLessThanOrEqual(szenen.length / 2);
  expect(new Set(szenen.map((s) => s.gruende![0])).size).toBe(szenen.length);
});

// Die Komponente wertet immer den ersten Satz als richtig: Er muss auf das Gegenargument der Szene eingehen.
test("weiter: an erster Stelle steht in jeder Szene der Beitrag, der auf das Gegenargument eingeht", () => {
  const kern: Record<string, string> = {
    spender: "Zwei Spender",
    handy: "Sekretariat",
    garten: "Betreuung gießen",
    radweg: "wiegen wenig",
    buecherei: "angeboten aufzupassen",
    draussen: "Pavillon",
  };
  const szenen = parse(weiterYaml) as Szene[];
  expect(szenen.map((s) => s.id)).toEqual(Object.keys(kern));
  for (const s of szenen) {
    expect(s.saetze![0]).toContain(kern[s.id]);
    for (const x of s.saetze!.slice(1)) expect(x).not.toContain(kern[s.id]);
  }
});
