import { useEffect, useState } from "react";
import { Ban, Download, Eye, History, LogOut, PenLine, RotateCcw, Tag, Trash2, Trophy, UserRoundPen } from "lucide-react";
import { TITLES, titleById } from "@gambitlab/protocol";
import { TitleTag } from "../components/titles/Titles";
import { ACTION_LABEL, ago, api, CATEGORY_LABEL, date, dateTime, MODE_LABEL, PROVIDER_LABEL, syncText, type GameRow, type UserDetail } from "./api";
import { ActivityGrid } from "./charts";
import { CHAPTER1 } from "../components/story/chapter1";
import { Button, ConfirmDialog, Dialog, FIELD, Kpi, Panel, PlayerChip, Replay, resultClass, resultText } from "./parts";
import { Loading, useLoad } from "./pages";

const WORLD_NAME: Record<string, string> = Object.fromEntries(CHAPTER1.worlds.map((w) => [String(w.index), w.name]));

type Ask =
  | { kind: "rename" | "tag" | "block" | "title" }
  | { kind: "restore"; version: number }
  | { kind: "delete" }
  | { kind: "snapshot"; version: number }
  | null;

/** One account, all of it: who, numbers, activity, games, what changed, and what the admin can do */
export function PlayerPage({ id }: { id: string }) {
  const { data: d, error, reload } = useLoad<UserDetail>(`hub/users/${encodeURIComponent(id)}`, [id]);
  const [ask, setAsk] = useState<Ask>(null);
  const [replay, setReplay] = useState<GameRow | null>(null);
  const [flash, setFlash] = useState("");
  const [gamesShown, setGamesShown] = useState(20);
  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(""), 3500);
    return () => clearTimeout(t);
  }, [flash]);
  if (!d) return <Loading error={error} />;
  const u = d.user;
  const base = `hub/users/${encodeURIComponent(u.id)}`;
  const run = async (path: string, body: unknown, done: string) => {
    try {
      await api(`${base}/${path}`, body);
      setFlash(done);
      reload();
    } catch (e) {
      setFlash((e as Error).message);
    }
  };
  const blocked = d.devices.some((x) => x.blocked);
  const ratings = Object.fromEntries(d.ratings.map((r) => [r.category, r]));

  return (
    <div className="space-y-4">
      {/* ------------------------------------------------------------ who */}
      <Panel>
        <div className="flex flex-wrap items-center gap-4">
          <PlayerChip u={u} size="w-14 h-14" aura sub={<>Inscrit le {date(u.created_at)} · vu {ago(u.last_seen)}</>} />
          <div className="flex flex-wrap gap-1.5">
            {u.title && <TitleTag id={u.title} />}
            {!!u.must_rename && <span className="text-[11px] uppercase font-bold text-amber-300 bg-amber-500/10 rounded px-2 py-0.5">doit changer de pseudo</span>}
            {blocked && <span className="text-[11px] uppercase font-bold text-red-300 bg-red-500/10 rounded px-2 py-0.5">bloqué</span>}
            {d.identities.map((i) => (
              <span key={i.provider} className="text-[11px] text-zinc-300 bg-white/[0.06] rounded px-2 py-0.5">
                {PROVIDER_LABEL[i.provider] ?? i.provider} · {i.login}
              </span>
            ))}
          </div>
          <div className="ml-auto flex flex-wrap gap-1.5">
            <Button onClick={() => setAsk({ kind: "rename" })}>
              <UserRoundPen className="w-4 h-4" /> Renommer
            </Button>
            <Button onClick={() => setAsk({ kind: "tag" })}>
              <Tag className="w-4 h-4" /> Numéro
            </Button>
            <Button onClick={() => setAsk({ kind: "title" })}>
              <Trophy className="w-4 h-4" /> Titre
            </Button>
            <Button onClick={() => run("logout-all", {}, "Déconnecté de tous ses appareils.")}>
              <LogOut className="w-4 h-4" /> Déconnecter
            </Button>
            <a href={`/admin/api/${base}/export`} className="px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 bg-white/[0.06] hover:bg-white/10 border border-white/10">
              <Download className="w-4 h-4" /> Exporter
            </a>
            {blocked ? (
              <Button kind="danger" onClick={() => run("unblock", {}, "Débloqué.")}>
                <Ban className="w-4 h-4" /> Débloquer
              </Button>
            ) : (
              <Button kind="danger" onClick={() => setAsk({ kind: "block" })}>
                <Ban className="w-4 h-4" /> Bloquer
              </Button>
            )}
            <Button kind="danger" onClick={() => setAsk({ kind: "delete" })}>
              <Trash2 className="w-4 h-4" /> Supprimer
            </Button>
          </div>
        </div>
        {flash && <p className="mt-3 text-sm text-emerald-300">{flash}</p>}
      </Panel>

      {/* ------------------------------------------------------------ numbers */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        <Kpi label="Parties" value={d.record.total} hint={`${d.record.wins} V · ${d.record.draws} N · ${d.record.losses} D`} />
        {(["bullet", "blitz", "rapid"] as const).map((c) => (
          <Kpi key={c} label={`${CATEGORY_LABEL[c]} (classé)`} value={ratings[c] ? Math.round(ratings[c]!.r) : "–"} hint={ratings[c] ? `${ratings[c]!.games} parties · ±${Math.round(ratings[c]!.rd)}` : "pas encore"} />
        ))}
        <Kpi label="Problèmes" value={d.puzzles ? Math.round(d.puzzles.rating) : "–"} hint={d.puzzles ? `${d.puzzles.solved} réussis · série ${d.puzzles.daily_best}` : undefined} />
        <Kpi label="Histoire" value={d.training ? `${d.training.stars} ★` : "–"} hint={d.training ? `${d.training.lessons.length} cours finis` : undefined} />
      </div>

      <div className="grid xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-4">
        <div className="space-y-4 min-w-0">
          {/* ------------------------------------------------------------ games */}
          <Panel title={`Parties (${d.games.length})`} right={<span className="text-xs text-zinc-500">{d.record.byMode.map(([m, n]) => `${MODE_LABEL[m] ?? m} ${n}`).join(" · ")}</span>}>
            {d.games.length ? (
              <>
                <ul className="divide-y divide-white/[0.06] text-sm">
                  {d.games.slice(0, gamesShown).map((g) => (
                    <li key={g.id} className="py-1.5 flex items-center gap-3">
                      <span className="w-24 shrink-0 text-xs text-zinc-500">{dateTime(g.at)}</span>
                      <span className="w-20 shrink-0 text-xs text-zinc-400">
                        {MODE_LABEL[g.mode] ?? g.mode}
                        {g.bot ? ` ${g.bot}` : ""}
                      </span>
                      <span className="truncate flex-1 min-w-0">
                        {g.white} – {g.black}
                        {g.opening && <span className="text-zinc-500"> · {g.opening}</span>}
                      </span>
                      <span className={`w-16 shrink-0 text-xs ${resultClass(g.playerResult)}`}>{resultText(g)}</span>
                      {g.hasPgn && (
                        <Button kind="ghost" onClick={() => setReplay(g)} title="Rejouer">
                          <Eye className="w-4 h-4" />
                        </Button>
                      )}
                    </li>
                  ))}
                </ul>
                {gamesShown < d.games.length && (
                  <button type="button" className="mt-2 text-sm text-red-300 hover:underline" onClick={() => setGamesShown((n) => n + 40)}>
                    Voir plus
                  </button>
                )}
              </>
            ) : (
              <p className="text-sm text-zinc-500">Aucune partie synchronisée.</p>
            )}
          </Panel>

          {/* ------------------------------------------------------------ history */}
          <Panel title="Historique des données" right={<History className="w-4 h-4 text-zinc-500" />}>
            {d.history.length ? (
              <ul className="divide-y divide-white/[0.06] text-sm">
                {d.history.map((h) => (
                  <li key={h.version} className="py-2 flex items-start gap-3">
                    <span className="text-xs text-zinc-500 tabular-nums w-10 shrink-0 pt-0.5">v{h.version}</span>
                    <div className="flex-1 min-w-0">
                      <p className="break-words">{syncText(h.summary)}</p>
                      <p className="text-xs text-zinc-500">
                        {dateTime(h.at)}
                        {h.device === "admin" ? " · remise par l'admin" : h.device ? ` · ${d.devices.find((x) => x.client === h.device)?.platform ?? "appareil"} ${h.device.slice(0, 6)}` : ""}
                      </p>
                    </div>
                    {h.full && (
                      <div className="flex gap-1 shrink-0">
                        <Button kind="ghost" onClick={() => setAsk({ kind: "snapshot", version: h.version })} title="Voir cette version">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button kind="ghost" onClick={() => setAsk({ kind: "restore", version: h.version })} title="Restaurer cette version">
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-zinc-500">Rien encore : l'historique se remplit à chaque synchro à partir de maintenant. Les 10 dernières versions sont gardées en entier.</p>
            )}
          </Panel>

          {/* ------------------------------------------------------------ training */}
          {d.training && (
            <Panel title="Entraînement">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-zinc-500 mb-1.5">Histoire, étoiles par monde</p>
                  <table className="w-full text-sm">
                    <thead className="text-xs text-zinc-500 text-left">
                      <tr>
                        <th className="font-medium">Monde</th>
                        <th className="font-medium text-right">Normal</th>
                        <th className="font-medium text-right">Difficile</th>
                        <th className="font-medium text-right">Maître</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(d.training.worlds)
                        .sort()
                        .map(([w, r]) => (
                          <tr key={w} className="border-t border-white/[0.06]">
                            <td className="py-1">
                              {w}. {WORLD_NAME[w] ?? ""}
                            </td>
                            <td className="text-right tabular-nums">{r.normal}</td>
                            <td className="text-right tabular-nums">{r.difficile}</td>
                            <td className="text-right tabular-nums">{r.maitre}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                  <p className="text-xs text-zinc-500 mt-2">
                    Elo d'entraînement {d.training.trainingRating ? Math.round(d.training.trainingRating) : "–"} · {d.training.trainingGames} partie(s) d'histoire
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1.5">Cours finis ({d.training.lessons.length})</p>
                  <ul className="text-sm max-h-56 overflow-y-auto space-y-0.5">
                    {d.training.lessons.map((l) => (
                      <li key={l.id} className="flex gap-2">
                        <span className="truncate">{l.id}</span>
                        {l.perfect && <span className="text-amber-300 text-xs">parfait</span>}
                        <span className="ml-auto text-xs text-zinc-500 shrink-0">{date(l.at)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {d.puzzleAttempts.length > 0 && (
                <p className="text-xs text-zinc-500 mt-3">
                  Derniers problèmes : {d.puzzleAttempts.slice(0, 15).map((a) => (a.success ? "✓" : "✗")).join(" ")}
                </p>
              )}
            </Panel>
          )}
        </div>

        <div className="space-y-4 min-w-0">
          <NoteCard id={u.id} note={d.note} onSaved={() => (setFlash("Note enregistrée."), reload())} />

          <Panel title="Activité">
            <ActivityGrid days={d.activeDays} />
          </Panel>

          <Panel title={`Appareils (${d.devices.length})`}>
            {d.devices.length ? (
              <ul className="space-y-2 text-sm">
                {d.devices.map((x) => (
                  <li key={x.client} className="rounded-lg bg-white/[0.03] hover:bg-white/[0.06] px-3 py-2 cursor-pointer" onClick={() => (location.hash = `#/appareils/${x.client}`)}>
                    <p className="flex gap-2">
                      <span className="font-medium">{x.platform ?? "Appareil"}</span>
                      <span className="text-zinc-400">{x.version ? `v${x.version}` : ""}</span>
                      {x.blocked && <span className="text-red-300 text-xs">bloqué</span>}
                      <span className="ml-auto text-xs text-zinc-500">{ago(x.last_seen)}</span>
                    </p>
                    <p className="text-xs text-zinc-500 break-all">
                      {x.client.slice(0, 10)}… · depuis le {date(x.first_seen)} · {x.requests} requêtes, {x.errors} erreurs
                      {x.ips.length ? ` · ${x.ips.join(", ")}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-zinc-500">Reliés à sa prochaine connexion.</p>
            )}
            <p className="text-xs text-zinc-500 mt-3">
              Sessions ouvertes : {d.sessions.length}
              {d.sessions[0] && ` · dernière le ${date(d.sessions[0].created_at)}`}
            </p>
          </Panel>

          <Panel title="Titres">
            {d.titles.granted.length ? (
              <ul className="flex flex-wrap gap-2">
                {d.titles.granted.map((t) => (
                  <li key={t.title_id} className="flex items-center gap-1.5">
                    <TitleTag id={t.title_id} />
                    <button
                      type="button"
                      title="Retirer"
                      className="text-xs text-zinc-500 hover:text-red-300"
                      onClick={async () => {
                        await api("titles/revoke", { userId: u.id, titleId: t.title_id }).catch(() => {});
                        setFlash("Titre retiré.");
                        reload();
                      }}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-zinc-500">Aucun titre donné à la main.</p>
            )}
            <p className="text-xs text-zinc-500 mt-2">Porté : {titleById(d.titles.equipped)?.label ?? "aucun"}</p>
          </Panel>

          <Panel title="Social">
            <p className="text-sm">
              {d.friends.filter((f) => f.status === "accepted").length} ami(s) · {d.messages.sent} message(s) envoyé(s) · {d.messages.received} reçu(s)
              {d.messages.reported ? <span className="text-red-300"> · {d.messages.reported} signalé(s)</span> : null}
            </p>
            {d.friends.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {d.friends.map((f) => (
                  <li key={f.id}>
                    <a href={`#/joueurs/${f.id}`} className={`text-xs rounded px-2 py-0.5 ${f.status === "accepted" ? "bg-white/[0.06]" : "bg-white/[0.03] text-zinc-500"}`}>
                      {f.name}#{f.tag}
                      {f.status !== "accepted" ? " (demande)" : ""}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {d.reported.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {d.reported.map((m) => (
                  <li key={m.id} className="text-sm rounded-lg bg-red-950/30 border border-red-900/40 px-3 py-2">
                    <p className="break-words">{m.body}</p>
                    <p className="text-xs text-zinc-500">
                      {m.from_id === u.id ? "envoyé" : "reçu"} · {dateTime(m.created_at)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs text-zinc-500 mt-2">Seuls les messages signalés sont lisibles ici : les autres restent privés entre joueurs.</p>
          </Panel>

          <Panel title="Journal de ce compte">
            {d.audit.length ? (
              <ul className="text-sm space-y-1">
                {d.audit.map((a, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-xs text-zinc-500 w-24 shrink-0">{dateTime(a.at)}</span>
                    <span>
                      {ACTION_LABEL[a.action] ?? a.action}
                      {a.detail && <span className="text-zinc-400"> · {a.detail}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-zinc-500">Aucune action de l'admin sur ce compte.</p>
            )}
          </Panel>

          {d.settings && (
            <Panel title="Réglages">
              <details>
                <summary className="text-sm text-zinc-400 cursor-pointer">Voir les réglages synchronisés</summary>
                <pre className="mt-2 text-xs text-zinc-300 whitespace-pre-wrap break-all max-h-72 overflow-y-auto">{JSON.stringify(d.settings, null, 2)}</pre>
              </details>
            </Panel>
          )}
        </div>
      </div>

      {/* ------------------------------------------------------------ dialogs */}
      {replay && <Replay userId={u.id} game={replay} onClose={() => setReplay(null)} />}
      {ask?.kind === "rename" && (
        <AskText
          title="Renommer"
          label={`Nouveau pseudo pour ${u.name}#${u.tag} (sans délai de 30 jours, les règles de pseudo s'appliquent)`}
          initial={u.name}
          onClose={() => setAsk(null)}
          extra={
            <Button kind="ghost" onClick={() => (run("force-rename", {}, "Il choisira un nouveau pseudo à sa prochaine visite."), setAsk(null))}>
              <PenLine className="w-4 h-4" /> Lui imposer d'en choisir un
            </Button>
          }
          onSubmit={(name) => run("rename", { name }, "Pseudo changé.")}
        />
      )}
      {ask?.kind === "tag" && <AskText title="Numéro" label="Nouveau numéro : 2 à 6 lettres ou chiffres (ex. 2525, CEO)" initial={u.tag} onClose={() => setAsk(null)} onSubmit={(tag) => run("tag", { tag }, "Numéro changé.")} />}
      {ask?.kind === "block" && (
        <AskText title="Bloquer" label="Raison (gardée dans le journal). Tous ses appareils sont bloqués et ses sessions fermées." initial="" onClose={() => setAsk(null)} onSubmit={(reason) => run("block", { reason }, "Compte bloqué.")} />
      )}
      {ask?.kind === "title" && <GiveTitle onClose={() => setAsk(null)} onGive={(titleId) => (setAsk(null), api("titles/grant", { who: u.id, titleId }).then(() => (setFlash("Titre donné."), reload())).catch((e: Error) => setFlash(e.message)))} />}
      {ask?.kind === "snapshot" && <Snapshot path={`${base}/history/${ask.version}`} version={ask.version} onClose={() => setAsk(null)} />}
      {ask?.kind === "restore" && (
        <ConfirmDialog
          title="Restaurer des données"
          text={
            <>
              <p>
                Remettre la version <b>v{ask.version}</b> de la sauvegarde de {u.name} comme version actuelle.
              </p>
              <p className="text-zinc-400">Ses appareils la fusionnent à leur prochaine synchro (les parties jouées depuis peuvent revenir). L'actuelle reste dans l'historique.</p>
            </>
          }
          action={(password) => api(`${base}/restore`, { version: ask.version, password })}
          onDone={() => (setAsk(null), setFlash("Version restaurée."), reload())}
          onClose={() => setAsk(null)}
        />
      )}
      {ask?.kind === "delete" && (
        <ConfirmDialog
          title="Supprimer le compte"
          text={
            <>
              <p>
                Supprimer définitivement <b>{u.name}#{u.tag}</b> : profil, sauvegarde, historique, classements, titres, amis et photo.
              </p>
              <p className="text-red-300">Impossible à annuler. Pense à l'exporter avant si besoin.</p>
            </>
          }
          action={(password) => api(`${base}/delete`, { password })}
          onDone={() => (location.hash = "#/joueurs")}
          onClose={() => setAsk(null)}
        />
      )}
    </div>
  );
}

function NoteCard({ id, note, onSaved }: { id: string; note: UserDetail["note"]; onSaved: () => void }) {
  const [text, setText] = useState(note?.note ?? "");
  useEffect(() => setText(note?.note ?? ""), [note]);
  const changed = text !== (note?.note ?? "");
  return (
    <Panel title="Note de l'admin" right={note && <span className="text-xs text-zinc-500">{ago(note.updated_at)}</span>}>
      <textarea className={`${FIELD} min-h-[5rem]`} placeholder="Visible seulement ici : contexte, avertissements, échanges…" value={text} onChange={(e) => setText(e.target.value)} />
      {changed && (
        <div className="mt-2 flex justify-end">
          <Button kind="primary" onClick={() => api(`hub/users/${encodeURIComponent(id)}/note`, { note: text }).then(onSaved)}>
            Enregistrer
          </Button>
        </div>
      )}
    </Panel>
  );
}

function AskText({ title, label, initial, onClose, onSubmit, extra }: { title: string; label: string; initial: string; onClose: () => void; onSubmit: (v: string) => Promise<void> | void; extra?: React.ReactNode }) {
  const [v, setV] = useState(initial);
  return (
    <Dialog title={title} onClose={onClose}>
      <form
        className="space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          await onSubmit(v.trim());
          onClose();
        }}
      >
        <label className="block text-sm text-zinc-300">
          {label}
          <input autoFocus className={`${FIELD} mt-1.5`} value={v} onChange={(e) => setV(e.target.value)} />
        </label>
        <div className="flex items-center gap-2">
          {extra}
          <span className="ml-auto" />
          <Button kind="ghost" onClick={onClose}>
            Annuler
          </Button>
          <button type="submit" className="px-3 py-1.5 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white">
            Valider
          </button>
        </div>
      </form>
    </Dialog>
  );
}

function GiveTitle({ onClose, onGive }: { onClose: () => void; onGive: (titleId: string) => void }) {
  const grantable = TITLES.filter((t) => t.rule.kind === "grant");
  const others = TITLES.filter((t) => t.rule.kind !== "grant");
  return (
    <Dialog title="Donner un titre" onClose={onClose} wide>
      <p className="text-sm text-zinc-400 mb-3">Les titres « donnés par Adrien » d'abord ; les autres se gagnent normalement, mais peuvent être donnés pour un test.</p>
      {[grantable, others].map((list, i) => (
        <div key={i} className="flex flex-wrap gap-2 mb-4">
          {list.map((t) => (
            <button key={t.id} type="button" title={t.how} onClick={() => onGive(t.id)} className="rounded-lg hover:bg-white/5 p-1">
              <TitleTag id={t.id} />
            </button>
          ))}
        </div>
      ))}
    </Dialog>
  );
}

function Snapshot({ path, version, onClose }: { path: string; version: number; onClose: () => void }) {
  const { data, error } = useLoad<Record<string, unknown>>(path);
  return (
    <Dialog title={`Sauvegarde v${version}`} onClose={onClose} wide>
      {!data ? (
        <Loading error={error} />
      ) : (
        <>
          <p className="text-sm text-zinc-400 mb-2">
            {Array.isArray(data.games) ? `${data.games.length} parties · ` : ""}
            {Object.keys(data).join(", ")}
          </p>
          <pre className="text-xs text-zinc-300 whitespace-pre-wrap break-all max-h-[60vh] overflow-y-auto bg-black/30 rounded-lg p-3">
            {JSON.stringify({ ...data, games: Array.isArray(data.games) ? `${data.games.length} parties (masquées)` : data.games }, null, 2)}
          </pre>
        </>
      )}
    </Dialog>
  );
}
