import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { uciSequenceToSan } from "@gambitlab/chess-core";
import type { EngineLine } from "@gambitlab/protocol";

export interface RawMultiPvResult {
  turn: "white" | "black";
  lines: EngineLine[];
}

export class StockfishPool {
  private proc: ChildProcessWithoutNullStreams | null = null;
  private ready = false;
  private binPath: string;
  private queue: Promise<unknown> = Promise.resolve();
  private lineListeners = new Set<(line: string) => void>();

  constructor(binPath: string) {
    this.binPath = binPath;
  }

  isBinaryPresent(): boolean {
    return fs.existsSync(this.binPath);
  }

  private async ensureStarted(): Promise<void> {
    if (this.proc && this.ready) return;
    if (!this.isBinaryPresent()) {
      throw new Error(`Binaire Stockfish introuvable : ${this.binPath}`);
    }

    const child = spawn(this.binPath, [], { stdio: ["pipe", "pipe", "pipe"] });
    this.proc = child;
    const rl = readline.createInterface({ input: child.stdout });
    rl.on("line", (line) => {
      for (const listener of this.lineListeners) {
        listener(line);
      }
    });

    child.on("exit", () => {
      this.proc = null;
      this.ready = false;
    });

    await this.sendAndWait("uci", (l) => l === "uciok", 4000);
    child.stdin.write("setoption name Threads value 2\n");
    child.stdin.write("setoption name Hash value 64\n");
    await this.sendAndWait("isready", (l) => l === "readyok", 4000);
    this.ready = true;
  }

  private sendAndWait(
    cmd: string,
    predicate: (line: string) => boolean,
    timeoutMs: number,
  ): Promise<string[]> {
    return new Promise((resolve, reject) => {
      if (!this.proc) {
        reject(new Error("Processus Stockfish non démarré"));
        return;
      }
      const collected: string[] = [];
      const timer = setTimeout(() => {
        this.lineListeners.delete(onLine);
        reject(new Error(`Timeout UCI sur commande: ${cmd}`));
      }, timeoutMs);

      const onLine = (line: string) => {
        collected.push(line);
        if (predicate(line)) {
          clearTimeout(timer);
          this.lineListeners.delete(onLine);
          resolve(collected);
        }
      };

      this.lineListeners.add(onLine);
      this.proc.stdin.write(`${cmd}\n`);
    });
  }

  analyze(fen: string, depth = 13, multipv = 3): Promise<RawMultiPvResult> {
    const run = async (): Promise<RawMultiPvResult> => {
      await this.ensureStarted();
      if (!this.proc) throw new Error("Stockfish indisponible");

      const turn: "white" | "black" = fen.split(" ")[1] === "b" ? "black" : "white";
      const sign = turn === "white" ? 1 : -1;

      this.proc.stdin.write(`setoption name MultiPV value ${multipv}\n`);
      await this.sendAndWait("isready", (l) => l === "readyok", 3000);
      this.proc.stdin.write(`position fen ${fen}\n`);

      const rawLines = await this.sendAndWait(
        `go depth ${depth}`,
        (l) => l.startsWith("bestmove "),
        8000,
      );

      // Keep the deepest info record for each multipv slot
      const byMultiPv = new Map<
        number,
        { depth: number; cpMover: number; mateMover: number | null; pvUci: string[] }
      >();

      for (const line of rawLines) {
        if (!line.startsWith("info ") || !line.includes(" pv ")) continue;
        const depthMatch = /\bdepth (\d+)/.exec(line);
        const mpvMatch = /\bmultipv (\d+)/.exec(line);
        const scoreMatch = /\bscore (cp|mate) (-?\d+)/.exec(line);
        const pvIdx = line.indexOf(" pv ");
        if (!depthMatch || !scoreMatch || pvIdx === -1) continue;

        const d = Number(depthMatch[1]);
        const mpv = mpvMatch ? Number(mpvMatch[1]) : 1;
        const kind = scoreMatch[1];
        const val = Number(scoreMatch[2]);
        const pvUci = line
          .slice(pvIdx + 4)
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 6);
        if (pvUci.length === 0) continue;

        const prev = byMultiPv.get(mpv);
        if (!prev || d >= prev.depth) {
          const mateMover = kind === "mate" ? val : null;
          const cpMover =
            kind === "mate" ? (val > 0 ? 10000 - val * 10 : -10000 - val * 10) : val;
          byMultiPv.set(mpv, { depth: d, cpMover, mateMover, pvUci });
        }
      }

      const lines: EngineLine[] = [...byMultiPv.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([mpv, item]) => {
          const pvSan = uciSequenceToSan(fen, item.pvUci);
          return {
            multipv: mpv,
            evalCpWhite: item.cpMover * sign,
            mateWhite: item.mateMover !== null ? item.mateMover * sign : null,
            bestUci: item.pvUci[0]!,
            bestSan: pvSan[0] ?? item.pvUci[0]!,
            pvUci: item.pvUci,
            pvSan,
          };
        });

      return { turn, lines };
    };

    const next = this.queue.then(run, run);
    this.queue = next.then(
      () => undefined,
      () => undefined,
    );
    return next;
  }
}

export function resolveDefaultStockfishPath(repoRoot: string): string {
  return path.resolve(
    repoRoot,
    "apps/desktop/src-tauri/binaries/stockfish-x86_64-unknown-linux-gnu",
  );
}
