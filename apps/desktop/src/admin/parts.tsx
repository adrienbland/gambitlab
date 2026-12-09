import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, X } from "lucide-react";
import { GameTree, INITIAL_FEN, variantOfPgn } from "@gambitlab/chess-core";
import { MiniBoard } from "../components/MiniBoard";
import { Avatar } from "../components/ui";
import { TitleAura } from "../components/titles/Titles";
import { api, dateTime, MODE_LABEL, type GameRow } from "./api";

/** Admin building blocks: panels, numbers, a dialog, the player chip, the game replayer. */

export function Panel({ title, children, right, className = "" }: { title?: string; children: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl bg-zinc-900/70 border border-white/[0.08] p-4 min-w-0 ${className}`}>
      {(title || right) && (
        <header className="flex items-center gap-3 mb-3">
          {title && <h2 className="font-display text-sm font-bold uppercase tracking-wide text-zinc-200">{title}</h2>}
          <div className="ml-auto flex items-center gap-2">{right}</div>
        </header>
      )}
      {children}
    </section>
  );
}

export function Kpi({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div className="rounded-xl bg-white/[0.04] px-3.5 py-3 min-w-0">
      <p className="text-xs text-zinc-400 truncate">{label}</p>
      <p className="text-xl font-semibold tabular-nums mt-0.5 truncate">{value}</p>
      {hint && <p className="text-[11px] text-zinc-500 truncate">{hint}</p>}
    </div>
  );
}

export function Button({ children, onClick, kind = "secondary", disabled, title }: { children: ReactNode; onClick: () => void; kind?: "primary" | "secondary" | "danger" | "ghost"; disabled?: boolean; title?: string }) {
  const style = {
    primary: "bg-red-600 hover:bg-red-500 text-white",
    secondary: "bg-white/[0.06] hover:bg-white/10 text-zinc-100 border border-white/10",
    danger: "bg-red-950/60 hover:bg-red-900/70 text-red-200 border border-red-800/60",
    ghost: "hover:bg-white/[0.06] text-zinc-300",
  }[kind];
  return (
    <button type="button" title={title} disabled={disabled} onClick={onClick} className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition disabled:opacity-40 ${style}`}>
      {children}
    </button>
  );
}

export const FIELD = "w-full rounded-lg bg-zinc-950 border border-white/10 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-red-500";

export function Dialog({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center p-4 overflow-y-auto" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-label={title} className={`mt-[6vh] w-full ${wide ? "max-w-4xl" : "max-w-md"} rounded-2xl bg-zinc-900 border border-white/10 p-5 shadow-2xl`}>
        <header className="flex items-center mb-4">
          <h2 className="font-display font-bold uppercase tracking-wide">{title}</h2>
          <button type="button" aria-label="Fermer" onClick={onClose} className="ml-auto p-1 rounded-lg hover:bg-white/10">
            <X className="w-4 h-4" />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}

/** A question that asks for the admin password again before something that cannot be undone */
export function ConfirmDialog({ title, text, action, onDone, onClose }: { title: string; text: ReactNode; action: (password: string) => Promise<unknown>; onDone: () => void; onClose: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <Dialog title={title} onClose={onClose}>
      <div className="text-sm text-zinc-300 space-y-2">{text}</div>
      <form
        className="mt-4 space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!password) return setError("Mot de passe demandé.");
          setBusy(true);
          try {
            await action(password);
            onDone();
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <input type="password" autoComplete="current-password" placeholder="Mot de passe admin" className={FIELD} value={password} onChange={(e) => (setPassword(e.target.value), setError(""))} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button kind="ghost" onClick={onClose}>
            Annuler
          </Button>
          <button type="submit" disabled={busy} className="px-3 py-1.5 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white disabled:opacity-40">
            Confirmer
          </button>
        </div>
      </form>
    </Dialog>
  );
}

const photoUrl = (id: string, v: number) => (v > 0 ? `/api/photos/${id}?v=${v}` : null);

/**
 * A player's avatar and pseudo#number. The title's aura only where nothing clips it (the
 * player's page): in tables and lists, which scroll, its glow would be cut off.
 */
export function PlayerChip({ u, size = "w-8 h-8", sub, aura = false }: { u: { id: string; name: string; tag: string; avatar: string; color: string; photo_v: number; title?: string | null }; size?: string; sub?: ReactNode; aura?: boolean }) {
  const avatar = <Avatar avatar={u.avatar} color={u.color} size={size} photo={photoUrl(u.id, u.photo_v)} />;
  return (
    <span className={`flex items-center min-w-0 ${aura ? "gap-5 p-3 -m-3" : "gap-2.5"}`}>
      {aura ? <TitleAura id={u.title}>{avatar}</TitleAura> : avatar}
      <span className="min-w-0">
        <span className="block truncate font-medium">
          {u.name}
          <span className="text-zinc-500">#{u.tag}</span>
        </span>
        {sub && <span className="block text-xs text-zinc-500 truncate">{sub}</span>}
      </span>
    </span>
  );
}

export const resultClass = (r: GameRow["playerResult"]) => (r === "win" ? "text-emerald-400" : r === "loss" ? "text-red-400" : r === "draw" ? "text-zinc-300" : "text-zinc-500");
export const resultText = (g: GameRow) => (g.inProgress ? "En cours" : g.playerResult === "win" ? "Gagnée" : g.playerResult === "loss" ? "Perdue" : g.playerResult === "draw" ? "Nulle" : g.result || "–");

/** A game played back move by move (arrows on the keyboard too) */
export function Replay({ userId, game, onClose }: { userId: string; game: GameRow; onClose: () => void }) {
  const [pgn, setPgn] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [ply, setPly] = useState(0);
  useEffect(() => {
    api<{ pgn: string }>(`hub/users/${encodeURIComponent(userId)}/games/${encodeURIComponent(game.id)}`)
      .then((g) => setPgn(g.pgn))
      .catch((e: Error) => setError(e.message));
  }, [userId, game.id]);
  const line = useMemo(() => {
    if (!pgn) return { fens: [INITIAL_FEN], sans: [] as string[] };
    try {
      const tree = new GameTree(INITIAL_FEN, variantOfPgn(pgn));
      tree.loadPgnMoves(pgn);
      const nodes = tree.getMainlineNodes();
      return { fens: [tree.getNode("root")!.fen, ...nodes.map((n) => n.fen)], sans: nodes.map((n) => n.san ?? "") };
    } catch {
      return { fens: [INITIAL_FEN], sans: [] as string[] };
    }
  }, [pgn]);
  useEffect(() => setPly(line.sans.length), [line]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setPly((p) => Math.max(0, p - 1));
      if (e.key === "ArrowRight") setPly((p) => Math.min(line.sans.length, p + 1));
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [line]);
  const step = (n: number) => setPly(Math.max(0, Math.min(line.sans.length, n)));
  return (
    <Dialog title={`${game.white} – ${game.black}`} onClose={onClose} wide>
      <p className="text-sm text-zinc-400 -mt-2 mb-4">
        {MODE_LABEL[game.mode] ?? game.mode} · {dateTime(game.at)} · {game.result || resultText(game)}
        {game.opening && ` · ${game.opening}`}
      </p>
      {error ? (
        <p className="text-sm text-red-400">{error}</p>
      ) : (
        <div className="grid md:grid-cols-[minmax(0,1fr)_16rem] gap-4">
          <div className="max-w-[30rem] w-full">
            <MiniBoard fen={line.fens[ply] ?? INITIAL_FEN} theme="ink" flipped={game.playerColor === "black"} />
            <div className="flex justify-center gap-1 mt-3">
              <Button kind="ghost" onClick={() => step(0)} title="Début">
                <ChevronFirst className="w-4 h-4" />
              </Button>
              <Button kind="ghost" onClick={() => step(ply - 1)} title="Coup précédent">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="px-3 py-1.5 text-sm tabular-nums text-zinc-400">
                {ply} / {line.sans.length}
              </span>
              <Button kind="ghost" onClick={() => step(ply + 1)} title="Coup suivant">
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button kind="ghost" onClick={() => step(line.sans.length)} title="Fin">
                <ChevronLast className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <ol className="max-h-[28rem] overflow-y-auto text-sm grid grid-cols-[2rem_1fr_1fr] content-start gap-y-0.5">
            {Array.from({ length: Math.ceil(line.sans.length / 2) }, (_, i) => (
              <li key={i} className="contents">
                <span className="text-zinc-500 tabular-nums">{i + 1}.</span>
                {[0, 1].map((k) => {
                  const n = i * 2 + k + 1;
                  const san = line.sans[n - 1];
                  return san ? (
                    <button key={k} type="button" onClick={() => step(n)} className={`text-left px-1.5 rounded ${n === ply ? "bg-red-600/30 text-white" : "hover:bg-white/5"}`}>
                      {san}
                    </button>
                  ) : (
                    <span key={k} />
                  );
                })}
              </li>
            ))}
            {!line.sans.length && <li className="col-span-3 text-zinc-500">{pgn === null ? "Chargement…" : "Pas de coups enregistrés."}</li>}
          </ol>
        </div>
      )}
    </Dialog>
  );
}
