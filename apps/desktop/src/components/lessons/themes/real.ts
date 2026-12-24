import type { ThemeInfo } from "../openings/build";
import { THEME_PUZZLES } from "./puzzles";

/** A lesson of real positions, chosen by scripts/theme-puzzles.mjs under the same id. */
export function real(id: string, title: string, summary: string): NonNullable<ThemeInfo["puzzles"]>[number] {
  return { id, title, summary, set: THEME_PUZZLES[id] ?? [] };
}
