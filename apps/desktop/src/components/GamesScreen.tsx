import { useState } from "react";
import { Play, Search, Trash2 } from "lucide-react";
import type { GameMode, SavedGameRecord } from "../bridge/storage";
import { Btn, Card, SideDot } from "./ui";

const MODE_LABEL: Record<GameMode, string> = {
  bot: "Bot",
  multiplayer: "Multi",
  chesscom: "Chess.com",
  imported: "Importée",
};

const RESULT = {
  win: { label: "Victoire", cls: "bg-emerald-500/15 text-emerald-300" },
  loss: { label: "Défaite", cls: "bg-red-500/15 text-red-300" },
  draw: { label: "Nulle", cls: "bg-zinc-700/50 text-zinc-200" },
} as const;

export function GameRow({
  game,
  onReview,
  onResume,
  onDelete,
}: {
  game: SavedGameRecord;
  onReview: (g: SavedGameRecord) => void;
  onResume: (g: SavedGameRecord) => void;
  onDelete?: (g: SavedGameRecord) => void;
}) {
  const result = game.playerResult ? RESULT[game.playerResult] : null;
  const canResume = game.inProgress && game.mode === "bot" && game.bot;
  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 hover:border-zinc-600 transition">
      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100 min-w-0">
          <SideDot side="white" /> <span className="truncate">{game.whiteName}</span>
          <span className="text-zinc-500 font-normal">contre</span>
          <SideDot side="black" /> <span className="truncate">{game.blackName}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
          <span className="px-1.5 py-0.5 rounded bg-zinc-800">{MODE_LABEL[game.mode]}</span>
          {result && <span className={`px-1.5 py-0.5 rounded ${result.cls}`}>{result.label}</span>}
          <span>{game.resultLabel}</span>
          {game.openingName && <span className="truncate">{game.openingName}</span>}
          {game.accuracy && (
            <span>
              Précision {game.accuracy.white}% / {game.accuracy.black}%
            </span>
          )}
          <span className="text-zinc-500">{game.playedAt}</span>
        </div>
      </div>
      <div className="flex gap-2 shrink-0">
        {canResume ? (
          <Btn kind="primary" onClick={() => onResume(game)}>
            <Play className="w-4 h-4" /> Reprendre
          </Btn>
        ) : (
          <Btn onClick={() => onReview(game)}>
            <Search className="w-4 h-4" /> Analyser
          </Btn>
        )}
        {onDelete && (
          <Btn kind="ghost" title="Supprimer cette partie" onClick={() => onDelete(game)}>
            <Trash2 className="w-4 h-4" />
          </Btn>
        )}
      </div>
    </div>
  );
}

export function GamesScreen({
  games,
  onReview,
  onResume,
  onDelete,
}: {
  games: SavedGameRecord[];
  onReview: (g: SavedGameRecord) => void;
  onResume: (g: SavedGameRecord) => void;
  onDelete: (g: SavedGameRecord) => void;
}) {
  const [mode, setMode] = useState<GameMode | "all">("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(30);
  const q = query.trim().toLowerCase();
  const shown = games.filter(
    (g) =>
      (mode === "all" || g.mode === mode) &&
      (!q || `${g.whiteName} ${g.blackName} ${g.openingName ?? ""}`.toLowerCase().includes(q)),
  );

  return (
    <div className="max-w-4xl w-full mx-auto px-4 py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-white">Mes parties ({shown.length})</h1>
        <input
          className="rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
          placeholder="Joueur ou ouverture"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {(["all", "bot", "multiplayer", "chesscom", "imported"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm ${
              mode === m ? "bg-amber-500 text-zinc-950 font-bold" : "bg-zinc-900 text-zinc-300"
            }`}
          >
            {m === "all" ? "Toutes" : MODE_LABEL[m]}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <Card>
          <p className="text-sm text-zinc-400 text-center">
            Aucune partie ici. Chaque partie jouée est enregistrée automatiquement.
          </p>
        </Card>
      ) : (
        <div className="space-y-2">
          {shown.slice(0, limit).map((g) => (
            <GameRow key={g.id} game={g} onReview={onReview} onResume={onResume} onDelete={onDelete} />
          ))}
          {shown.length > limit && (
            <Btn className="w-full" onClick={() => setLimit((l) => l + 30)}>
              Afficher plus
            </Btn>
          )}
        </div>
      )}
    </div>
  );
}
