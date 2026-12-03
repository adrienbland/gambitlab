import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { parseUciAnalysis, type RawMultiPvResult } from "@gambitlab/chess-core";

/** A position Stockfish cannot handle (legal, but outside its limits). */
export class UnsupportedPositionError extends Error {
  constructor() {
    super("Position trop inhabituelle pour Stockfish (trop de pièces d'un même camp).");
  }
}

/**
 * Stockfish only accepts positions whose extra pieces could come from promotions: a side cannot
 * have more queens, rooks, bishops or knights beyond the usual ones than pawns it has lost.
 * Chess.com variants (e.g. 7 knights at the start) break this, and Stockfish then stops answering.
 */
export function stockfishCanRead(fen: string): boolean {
  const board = fen.split(" ")[0] ?? "";
  for (const side of [(c: string) => c >= "A" && c <= "Z", (c: string) => c >= "a" && c <= "z"]) {
    const count: Record<string, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
    for (const c of board) if (side(c)) count[c.toLowerCase()] = (count[c.toLowerCase()] ?? 0) + 1;
    const extra = Math.max(0, count.q! - 1) + Math.max(0, count.r! - 2) + Math.max(0, count.b! - 2) + Math.max(0, count.n! - 2);
    if (count.k !== 1 || count.p! > 8 || extra > 8 - count.p!) return false;
  }
  return true;
}

/** Told about every failed search, with the position, to find what makes the engine stall. */
export type EngineFailure = { fen: string; depth: number; multipv: number; maxMs: number; error: string };

export class StockfishPool {
  static onFailure: ((f: EngineFailure) => void) | null = null;

  private proc: ChildProcessWithoutNullStreams | null = null;
  private ready = false;
  private binPath: string;
  private queue: Promise<unknown> = Promise.resolve();
  private lineListeners = new Set<(line: string) => void>();
  private threads: number;
  private hashMb: number;

  constructor(binPath: string, { threads = 2, hashMb = 64 } = {}) {
    this.binPath = binPath;
    this.threads = threads;
    this.hashMb = hashMb;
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
      // A killed engine exits after its replacement has started: leave the new one alone
      if (this.proc !== child) return;
      this.proc = null;
      this.ready = false;
    });

    await this.sendAndWait("uci", (l) => l === "uciok", 4000);
    child.stdin.write(`setoption name Threads value ${this.threads}\n`);
    child.stdin.write(`setoption name Hash value ${this.hashMb}\n`);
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

  /** A search that does not end would hold up every request after it: start a new engine. */
  private restart(): void {
    this.proc?.kill("SIGKILL");
    this.lineListeners.clear();
    this.proc = null;
    this.ready = false;
  }

  analyze(fen: string, depth = 13, multipv = 3, maxMs = 4000): Promise<RawMultiPvResult> {
    const run = async (): Promise<RawMultiPvResult> => {
      if (!stockfishCanRead(fen)) throw new UnsupportedPositionError();
      await this.ensureStarted();
      if (!this.proc) throw new Error("Stockfish indisponible");
      try {
        this.proc.stdin.write(`setoption name MultiPV value ${multipv}\n`);
        await this.sendAndWait("isready", (l) => l === "readyok", 3000);
        // Stockfish refuses some legal positions (e.g. 9 knights after promotions) and then never
        // answers "go": read its verdict first, and say so straight away
        this.proc.stdin.write(`position fen ${fen}\n`);
        const check = await this.sendAndWait("isready", (l) => l === "readyok", 3000);
        if (check.some((l) => l.includes("CRITICAL ERROR") || l.includes("Unsupported position"))) {
          throw new UnsupportedPositionError();
        }
        // Depth, but never longer than maxMs: Stockfish stops at the first limit reached
        const rawLines = await this.sendAndWait(
          `go depth ${depth} movetime ${maxMs}`,
          (l) => l.startsWith("bestmove "),
          maxMs + 4000,
        );
        return parseUciAnalysis(fen, rawLines);
      } catch (err) {
        if (err instanceof UnsupportedPositionError) throw err; // the engine is fine
        this.restart();
        const failure = { fen, depth, multipv, maxMs, error: err instanceof Error ? err.message : String(err) };
        console.error(JSON.stringify({ kind: "engine_failure", ...failure }));
        StockfishPool.onFailure?.(failure);
        throw err;
      }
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
