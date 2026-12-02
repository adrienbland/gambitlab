import { invoke } from "@tauri-apps/api/core";
import { parseUciAnalysis, type AnalyzeFn } from "@gambitlab/chess-core";
import { detectRuntime } from "./platform";

export const isDesktop = detectRuntime() === "tauri_desktop";

/** Bundled Stockfish on the player's own PC. */
export const localAnalyze: AnalyzeFn = async (fen, depth, multipv) =>
  parseUciAnalysis(fen, await invoke<string[]>("engine_analyze", { fen, depth, multipv }));

export const nativeRead = (key: string) => invoke<string | null>("store_read", { key });
export const nativeWrite = (key: string, contents: string) =>
  invoke<void>("store_write", { key, contents });
export const nativeExport = (contents: string) => invoke<string>("export_backup", { contents });
