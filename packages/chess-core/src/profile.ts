/** Figures of a player's profile page, from their saved games (app and server share it). */
import type { ProfileInsights, ResultCount } from "@gambitlab/protocol";

export interface ProfileGameLike {
  mode: string;
  playerResult?: "win" | "loss" | "draw" | null;
  inProgress?: boolean;
  openingName?: string;
  accuracy?: { white: number; black: number };
  playerColor?: "white" | "black";
  timestamp?: number;
}

const empty = (): ResultCount => ({ games: 0, wins: 0, draws: 0, losses: 0 });
const add = (c: ResultCount, r: "win" | "loss" | "draw") => {
  c.games++;
  if (r === "win") c.wins++;
  else if (r === "draw") c.draws++;
  else c.losses++;
};

export function profileInsights(games: ProfileGameLike[]): ProfileInsights {
  const done = games
    .filter((g): g is ProfileGameLike & { playerResult: "win" | "loss" | "draw" } => !g.inProgress && (g.playerResult === "win" || g.playerResult === "loss" || g.playerResult === "draw"))
    .sort((a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0));
  const modes: Record<string, ResultCount> = {};
  const families = new Map<string, ResultCount>();
  let accSum = 0;
  let analysed = 0;
  for (const g of done) {
    add((modes[g.mode] ??= empty()), g.playerResult);
    if (g.openingName) {
      const family = g.openingName.split(/ : |: /)[0]!.trim();
      if (!families.has(family)) families.set(family, empty());
      add(families.get(family)!, g.playerResult);
    }
    const acc = g.accuracy && g.playerColor ? g.accuracy[g.playerColor] : undefined;
    if (typeof acc === "number" && Number.isFinite(acc)) {
      accSum += acc;
      analysed++;
    }
  }
  let streak: ProfileInsights["streak"] = null;
  if (done.length) {
    let n = 0;
    while (n < done.length && done[n]!.playerResult === done[0]!.playerResult) n++;
    streak = { result: done[0]!.playerResult, count: n };
  }
  let best = 0;
  let run = 0;
  for (const g of done) {
    run = g.playerResult === "win" ? run + 1 : 0;
    best = Math.max(best, run);
  }
  const times = done.map((g) => g.timestamp ?? 0).filter((t) => t > 0);
  return {
    modes,
    accuracy: analysed ? Math.round((accSum / analysed) * 10) / 10 : null,
    analysed,
    openings: [...families.entries()]
      .map(([name, c]) => ({ name, ...c }))
      .sort((a, b) => b.games - a.games)
      .slice(0, 5),
    streak,
    bestWinStreak: best,
    firstAt: times.length ? Math.min(...times) : null,
    lastAt: times.length ? Math.max(...times) : null,
  };
}
