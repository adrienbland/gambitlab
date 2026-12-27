import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * "Human" bots: Maia (CSSLab, maia-chess v1.0), neural networks trained on Lichess games of
 * players rated 1100 to 1900, run by lc0. Maia plays the move a human of that level would most
 * likely play (one node: the network's policy, no search). One lc0 process per level, started
 * on first use and stopped after 10 idle minutes.
 */

export const MAIA_LEVELS = [1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900] as const;
const IDLE_MS = 10 * 60_000;

interface Proc {
  child: ChildProcessWithoutNullStreams;
  queue: Array<{ fen: string; resolve: (uci: string | null, chances: Map<string, number>) => void }>;
  busy: boolean;
  /** Chance of each move of the position being read, as lc0 lists them */
  chances: Map<string, number>;
  buffer: string;
  lastUsed: number;
}

export interface MaiaApi {
  available: () => boolean;
  /** Maia's move for this position at the nearest level, or null (not installed, error) */
  move: (fen: string, elo: number) => Promise<string | null>;
  /** Chance that a player of this level plays each legal move (its sum is 1), or null */
  chances: (fen: string, elo: number) => Promise<Map<string, number> | null>;
  levelOf: (elo: number) => number;
}

export function createMaia(dir: string, bin = process.env.LC0_BIN_PATH ?? path.join(dir, "lc0")): MaiaApi {
  const weightsOf = (level: number) => path.join(dir, "maia", `maia-${level}.pb.gz`);
  const ok = fs.existsSync(bin) && MAIA_LEVELS.every((l) => fs.existsSync(weightsOf(l)));
  const procs = new Map<number, Proc>();
  const levelOf = (elo: number) => MAIA_LEVELS.reduce((best, l) => (Math.abs(l - elo) < Math.abs(best - elo) ? l : best), 1500);

  const next = (p: Proc) => {
    if (p.busy || !p.queue.length) return;
    p.busy = true;
    p.child.stdin.write(`position fen ${p.queue[0]!.fen}\ngo nodes 1\n`);
  };

  const start = (level: number): Proc => {
    const child = spawn(bin, [`--weights=${weightsOf(level)}`, "--threads=1", "--minibatch-size=1", "--max-prefetch=0", "--verbose-move-stats", "--policy-softmax-temp=1"], { stdio: "pipe" });
    const p: Proc = { child, queue: [], busy: false, chances: new Map(), buffer: "", lastUsed: Date.now() };
    child.stdout.on("data", (d: Buffer) => {
      p.buffer += d.toString();
      let i: number;
      while ((i = p.buffer.indexOf("\n")) >= 0) {
        const line = p.buffer.slice(0, i).trim();
        p.buffer = p.buffer.slice(i + 1);
        const stat = /^info string ([a-h][1-8][a-h][1-8][qrbn]?) .*\(P: +([\d.]+)%\)/.exec(line);
        if (stat) p.chances.set(stat[1]!, Number(stat[2]) / 100);
        const m = /^bestmove (\S+)/.exec(line);
        if (m && p.busy) {
          p.busy = false;
          p.queue.shift()?.resolve(m[1] === "(none)" ? null : m[1]!, p.chances);
          p.chances = new Map();
          next(p);
        }
      }
    });
    child.stderr.on("data", () => {});
    const fail = () => {
      procs.delete(level);
      for (const q of p.queue.splice(0)) q.resolve(null, new Map());
    };
    child.on("exit", fail);
    child.on("error", fail);
    child.stdin.write("uci\nisready\n");
    procs.set(level, p);
    return p;
  };

  setInterval(() => {
    for (const [level, p] of procs) {
      if (!p.busy && !p.queue.length && Date.now() - p.lastUsed > IDLE_MS) {
        p.child.kill();
        procs.delete(level);
      }
    }
  }, 60_000).unref();

  const ask = (fen: string, elo: number): Promise<{ uci: string; chances: Map<string, number> } | null> => {
    if (!ok) return Promise.resolve(null);
    const level = levelOf(elo);
    const p = procs.get(level) ?? start(level);
    p.lastUsed = Date.now();
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), 8000);
      p.queue.push({
        fen,
        resolve: (uci, chances) => {
          clearTimeout(timer);
          resolve(uci ? { uci, chances } : null);
        },
      });
      next(p);
    });
  };

  return {
    available: () => ok,
    levelOf,
    move: async (fen, elo) => (await ask(fen, elo))?.uci ?? null,
    chances: async (fen, elo) => {
      const r = await ask(fen, elo);
      return r?.chances.size ? r.chances : null;
    },
  };
}
