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
  queue: Array<{ fen: string; resolve: (uci: string | null) => void }>;
  busy: boolean;
  buffer: string;
  lastUsed: number;
}

export interface MaiaApi {
  available: () => boolean;
  /** Maia's move for this position at the nearest level, or null (not installed, error) */
  move: (fen: string, elo: number) => Promise<string | null>;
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
    const child = spawn(bin, [`--weights=${weightsOf(level)}`, "--threads=1", "--minibatch-size=1", "--max-prefetch=0"], { stdio: "pipe" });
    const p: Proc = { child, queue: [], busy: false, buffer: "", lastUsed: Date.now() };
    child.stdout.on("data", (d: Buffer) => {
      p.buffer += d.toString();
      let i: number;
      while ((i = p.buffer.indexOf("\n")) >= 0) {
        const line = p.buffer.slice(0, i).trim();
        p.buffer = p.buffer.slice(i + 1);
        const m = /^bestmove (\S+)/.exec(line);
        if (m && p.busy) {
          p.busy = false;
          p.queue.shift()?.resolve(m[1] === "(none)" ? null : m[1]!);
          next(p);
        }
      }
    });
    child.stderr.on("data", () => {});
    const fail = () => {
      procs.delete(level);
      for (const q of p.queue.splice(0)) q.resolve(null);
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

  return {
    available: () => ok,
    levelOf,
    move: (fen, elo) => {
      if (!ok) return Promise.resolve(null);
      const level = levelOf(elo);
      const p = procs.get(level) ?? start(level);
      p.lastUsed = Date.now();
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(null), 8000);
        p.queue.push({
          fen,
          resolve: (uci) => {
            clearTimeout(timer);
            resolve(uci);
          },
        });
        next(p);
      });
    },
  };
}
