import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { parseUciAnalysis, type RawMultiPvResult } from "@gambitlab/chess-core";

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


      this.proc.stdin.write(`setoption name MultiPV value ${multipv}\n`);
      await this.sendAndWait("isready", (l) => l === "readyok", 3000);
      this.proc.stdin.write(`position fen ${fen}\n`);

      const rawLines = await this.sendAndWait(
        `go depth ${depth}`,
        (l) => l.startsWith("bestmove "),
        8000,
      );

      return parseUciAnalysis(fen, rawLines);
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
