import { describe, expect, it } from "vitest";
import { eloOfLevel, levelOfElo, gameXp, levelOf, xpAt, type BotTrait, type BotTraits } from "@gambitlab/protocol";
import { addToBook, bookMove, bookTree, brainMoves, brainScores, GameTree, INITIAL_FEN, learn, pickBrainMove, REPERTOIRE, repertoireBook, softmax, type Lesson } from "./index.js";

/** Repeatable dice */
const dice = (seed: number) => () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const chance = (tastes: BotTraits, fen: string, uci: string, evals: Array<{ uci: string; cp: number }> = [], elo = 1200) => {
  const moves = brainMoves(fen, evals);
  return softmax(brainScores(tastes, elo, moves))[moves.findIndex((m) => m.uci === uci)]!;
};
/** Mean ln-likelihood of the moves played: closer to 0 is better */
const fit = (tastes: BotTraits, lessons: Lesson[]) => lessons.reduce((sum, l) => sum + Math.log(softmax(brainScores(tastes, 1200, l.moves))[l.played]!), 0) / lessons.length;
const ITALIAN = "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4";

describe("a player's bot", () => {
  it("sees every legal move, castling written like the engines", () => {
    expect(brainMoves(INITIAL_FEN, [])).toHaveLength(20);
    const castle = brainMoves(ITALIAN, [{ uci: "e1g1", cp: 40 }]).find((m) => m.uci === "e1g1")!;
    expect(castle).toMatchObject({ alias: "e1h1", loss: 0 });
    expect(brainMoves("8/P6k/8/8/8/8/7K/8 w - - 0 1", []).map((m) => m.uci)).toContain("a7a8q");
  });

  it("follows its tastes", () => {
    const more = (trait: BotTrait, uci: string, fen = ITALIAN) =>
      expect(chance({ [trait]: 2 }, fen, uci)).toBeGreaterThan(2 * chance({}, fen, uci));
    expect(chance({ sacrifice: 3 }, ITALIAN, "c4f7")).toBeGreaterThan(1.5 * chance({}, ITALIAN, "c4f7"));
    more("checks", "c4f7");
    more("develop", "e1g1");
    more("flanks", "h2h4");
    more("king", "e1e2");
    more("trades", "d1d8", "rnbqkbnr/ppp2ppp/8/4p3/4P3/8/PPP2PPP/RNBQKBNR w KQkq - 0 4");
  });

  it("the higher the level, the fewer the mistakes", () => {
    const evals = [{ uci: "e1g1", cp: 40 }, { uci: "d2d3", cp: 30 }, { uci: "a2a3", cp: -60 }];
    const ok = (elo: number) => chance({}, ITALIAN, "e1g1", evals, elo) + chance({}, ITALIAN, "d2d3", evals, elo);
    expect(ok(800)).toBeLessThan(ok(1600));
    expect(ok(2600)).toBeGreaterThan(0.95);
  });

  it("takes the tastes of whoever plays it, game after game", () => {
    const player: BotTraits = { attack: 1.5, flanks: -1.5, queen: 1 };
    const random = dice(7);
    const games = Array.from({ length: 16 }, () => {
      const t = new GameTree();
      const lessons: Lesson[] = [];
      for (let i = 0; i < 40 && !t.getStatus().isGameOver; i++) {
        const moves = brainMoves(t.current.fen, []);
        const m = pickBrainMove(player, 1200, moves, random)!;
        lessons.push({ moves, played: moves.indexOf(m) });
        t.playUci(m.uci);
      }
      return lessons;
    });
    const exam = games.slice(12).flat();
    let bot: BotTraits = {};
    const first = learn(bot, 1200, games[0]!);
    // One game is seen, without turning it upside down
    expect(Math.max(...Object.values(first).map(Math.abs))).toBeGreaterThan(0.15);
    expect(Math.max(...Object.values(first).map(Math.abs))).toBeLessThan(1);
    games.slice(0, 12).forEach((g, i) => (bot = learn(bot, 1200, g, i)));
    expect(bot.attack).toBeGreaterThan(0.6);
    expect(bot.queen).toBeGreaterThan(0.4);
    expect(bot.flanks).toBeLessThan(-0.6);
    expect(fit(bot, exam)).toBeGreaterThan(fit(first, exam));
    expect(fit(first, exam)).toBeGreaterThan(fit({}, exam));
    expect(learn(bot, 1200, [])).toBe(bot);
  });

  it("grows from level 1 to 100, faster when it loses", () => {
    expect([levelOf(0), levelOf(xpAt(2) - 1), levelOf(xpAt(2)), levelOf(xpAt(100)), levelOf(1e9)]).toEqual([1, 1, 2, 100, 100]);
    expect([eloOfLevel(1), eloOfLevel(100)]).toEqual([400, 2380]);
    for (let l = 1; l <= 100; l++) expect(levelOfElo(eloOfLevel(l))).toBe(l);
    expect(levelOf(gameXp("loss", 60))).toBeGreaterThan(2);
    expect(gameXp("loss", 60)).toBeGreaterThan(gameXp("win", 60));
    expect(gameXp("loss", 12)).toBeLessThan(gameXp("loss", 60));
  });

  it("every opening it can be taught is made of legal moves", () => {
    for (const r of REPERTOIRE)
      for (const l of r.lines) {
        const t = new GameTree();
        for (const san of l.split(" ")) expect(t.playSan(san), `${r.id} ${san}`).not.toBeNull();
      }
    expect(new Set(REPERTOIRE.map((r) => r.id)).size).toBe(REPERTOIRE.length);
  });

  it("plays its book, by frequency, on its side only", () => {
    const book = {};
    addToBook(book, ["d4", "d5"], "white", 3);
    addToBook(book, ["e4", "e5"], "white", 1);
    expect(bookMove([book], INITIAL_FEN, () => 0.5)).toBe("d2d4");
    expect(bookMove([book], INITIAL_FEN, () => 0.9)).toBe("e2e4");
    expect(bookMove([book], "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1")).toBeNull();
    expect(bookMove([repertoireBook(["french"])], "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1")).toBe("e7e6");
  });

  it("shows its book as a tree, the opponent's answers worked out", () => {
    const book = repertoireBook(["italian", "sicilian"]);
    const white = bookTree([book], "white");
    expect(white.map((n) => n.san)).toEqual(["e4"]);
    expect(white[0]!.children.map((n) => n.san)).toEqual(["e5"]);
    const black = bookTree([book], "black");
    expect(black[0]!.san).toBe("e4");
    expect(black[0]!.children.map((n) => n.san)).toEqual(["c5"]);
    // The two lines part at White's second move, and their shares add up
    expect(black[0]!.children[0]!.children.map((n) => n.san).sort()).toEqual(["Nc3", "Nf3"]);
    expect(black[0]!.children[0]!.children.reduce((a, n) => a + n.share, 0)).toBeCloseTo(1);
  });
});
