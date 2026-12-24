import { it } from "vitest";
import { writeFileSync } from "node:fs";
import { GameTree } from "@gambitlab/chess-core";
import { COURSES } from "./courses";
import { stepFens, alternatives } from "./engine";
/**
 * Not a test of its own: writes every move of the written lessons for scripts/check-lessons.mjs,
 * which asks Stockfish about each of them. LESSONS_OUT: where to; CATS: categories, COURSES: course ids to export.
 */
const OUT = process.env.LESSONS_OUT;
const FILTER = process.env.CATS?.split(",");
const ONLY = process.env.COURSES?.split(",").filter(Boolean);
it.skipIf(!OUT)("export", () => {
  const out: unknown[] = []; const bad: string[] = []; let n = 0;
  for (const c of COURSES) for (const l of c.lessons) {
    if (FILTER && !FILTER.includes(c.category)) continue;
    if (ONLY?.length && !ONLY.includes(c.id)) continue;
    n++;
    if (/-(review|tactics)$/.test(l.id)) continue;
    let fens: string[]; try { fens = stepFens(l); } catch (e) { bad.push((e as Error).message); continue; }
    l.steps.forEach((s, i) => {
      if (s.say.length > 140) bad.push(`${l.id} ${i + 1} : ${s.say.length} car. ${s.say}`);
      if (s.type === "move" && ((s.hint?.length ?? 0) > 150 || (s.success?.length ?? 0) > 150)) bad.push(`${l.id} ${i + 1} : indice ou succès trop long`);
      if (s.type === "move" && s.say.startsWith("À toi maintenant")) return;
      const t = new GameTree(fens[i]);
      const push = (uci: string, who: string, text: string) => { const fen = t.current.fen; const here = t.current.id; const nd = t.playUci(uci)!; out.push({ l: l.id, i: i + 1, who, san: nd.san, fen, after: nd.fen, text }); t.selectNode(here); };
      const line = s.type === "say" ? s.play ?? [] : s.type === "move" ? [...(s.pre ?? []), ...s.solution] : [];
      const player = s.orientation === "black" ? "b" : "w";
      line.forEach((e) => { alternatives(e).forEach((u, a) => { const mine = t.current.fen.split(" ")[1] === player; push(u, mine ? (a ? "alt" : "moi") : "adv", s.say); }); t.playUci(alternatives(e)[0]!); });
      if (s.type === "move") for (const [u, txt] of Object.entries(s.wrong ?? {})) { const w = new GameTree(fens[i]); for (const p of s.pre ?? []) w.playUci(p); const fen = w.current.fen; const nd = w.playUci(u)!; out.push({ l: l.id, i: i + 1, who: "faux", san: nd.san, fen, after: nd.fen, text: txt }); }
    });
  }
  writeFileSync(OUT!, JSON.stringify({ lessons: n, bad, moves: out }));
});
