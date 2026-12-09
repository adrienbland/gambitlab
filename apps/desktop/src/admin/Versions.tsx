import { useEffect, useState, type ReactNode } from "react";
import { Database, Hammer, Rocket, RotateCcw, Square } from "lucide-react";
import { api, dateTime } from "./api";
import { Button, ConfirmDialog, Kpi, Panel } from "./parts";
import { Loading, useLoad } from "./pages";

/**
 * Versions: what is in production and in test, the build in progress with its log, the
 * buttons of the release runner (build and test, production, back, stop), the release notes
 * and the database backups (one is made automatically before every production change).
 */

interface Status {
  prod: string | null;
  previous: string | null;
  test: string | null;
  releases: Record<string, { builtAt: number }>;
  job: { action: string; version: string; startedAt: number; running: boolean; error: string | null; log: string[]; endedAt?: number } | null;
  head: { version: string; clean: boolean } | null;
  published: string | null;
  testUrl: string;
  at: number;
}

const ACTION: Record<string, string> = { build: "Construction", buildtest: "Construction et test", test: "Mise en test", prod: "Mise en production", rollback: "Retour en arrière", stop: "Arrêt" };

export function Versions() {
  const [status, setStatus] = useState<Status | null>(null);
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState("");
  const [ask, setAsk] = useState<null | { action: "prod" | "rollback"; version: string }>(null);
  const [flash, setFlash] = useState("");
  const backups = useLoad<{ name: string; size: number; at: number }[]>("hub/backups");
  const notes = useLoad<{ version: string; date: string | null; body: string }[]>("hub/changelog");

  useEffect(() => {
    let live = true;
    const load = () =>
      api<{ available: boolean; status: Status | null }>("releases")
        .then((r) => live && (setAvailable(r.available), setStatus(r.status)))
        .catch((e: Error) => live && setError(e.message));
    void load();
    // Every 3 s while something runs, every 20 s otherwise
    const t = setInterval(load, status?.job?.running ? 3000 : 20_000);
    return () => {
      live = false;
      clearInterval(t);
    };
  }, [status?.job?.running]);

  const request = async (action: string, version: string, password?: string) => {
    await api("releases", { action, version, password });
    setFlash(`${ACTION[action] ?? action} de ${version} demandée.`);
  };

  if (!available) return <Panel><p className="text-sm text-zinc-400">Pas de gestion des versions ici (serveur de test).</p></Panel>;
  if (!status) return <Loading error={error} />;
  const job = status.job;
  const head = status.head?.version;
  const canBuild = !!head && !job?.running && !status.releases[head];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <Kpi label="En production" value={status.prod ?? "–"} hint={status.previous ? `avant : ${status.previous}` : undefined} />
        <Kpi label="En test" value={status.test ?? "–"} hint={status.testUrl} />
        <Kpi label="Code actuel" value={head ?? "–"} hint={status.head?.clean ? "tout est commité" : "modifications non commitées"} />
        <Kpi label="Proposée aux apps" value={status.published ?? "–"} />
      </div>
      <Panel title="Actions">
        <div className="flex flex-wrap gap-2">
          <Button kind="primary" disabled={!canBuild} onClick={() => head && request("buildtest", head).catch((e: Error) => setFlash(e.message))} title={canBuild ? "" : "Déjà construite, ou une action en cours"}>
            <Hammer className="w-4 h-4" /> Construire et tester {head}
          </Button>
          <Button disabled={!status.test || status.test === status.prod || !!job?.running} onClick={() => status.test && setAsk({ action: "prod", version: status.test })}>
            <Rocket className="w-4 h-4" /> Mettre {status.test} en production
          </Button>
          <Button kind="danger" disabled={!status.previous || !!job?.running} onClick={() => status.previous && setAsk({ action: "rollback", version: status.previous })}>
            <RotateCcw className="w-4 h-4" /> Revenir à {status.previous ?? "–"}
          </Button>
          {job?.running && (
            <Button kind="danger" onClick={() => request("stop", job.version).catch((e: Error) => setFlash(e.message))}>
              <Square className="w-4 h-4" /> Arrêter
            </Button>
          )}
        </div>
        <p className="text-xs text-zinc-500 mt-2">La base est sauvegardée automatiquement avant chaque mise en production et chaque retour en arrière.</p>
        {flash && <p className="text-sm text-emerald-300 mt-2">{flash}</p>}
      </Panel>
      {job && (
        <Panel title={`${ACTION[job.action] ?? job.action} ${job.version}`} right={<span className={`text-xs font-semibold ${job.running ? "text-amber-300 animate-pulse" : job.error ? "text-red-400" : "text-emerald-400"}`}>{job.running ? "en cours" : job.error ? "échec" : "terminé"}</span>}>
          <ol className="text-sm space-y-1 font-mono">
            {job.log.map((l, i) => (
              <li key={i} className={i === job.log.length - 1 && job.running ? "text-white" : "text-zinc-400"}>
                {l}
              </li>
            ))}
          </ol>
          {job.error && <p className="text-sm text-red-400 mt-2">{job.error}</p>}
        </Panel>
      )}
      <div className="grid xl:grid-cols-2 gap-4">
        <Panel title="Notes de version">
          {!notes.data ? (
            <Loading error={notes.error} />
          ) : (
            <div className="space-y-4 max-h-[36rem] overflow-y-auto pr-1">
              {notes.data.map((n) => (
                <article key={n.version}>
                  <h3 className="font-semibold">
                    {n.version} <span className="text-xs text-zinc-500 font-normal">{n.date}</span>
                    {n.version === status.prod && <span className="ml-2 text-[10px] uppercase text-emerald-300">prod</span>}
                    {n.version === status.test && <span className="ml-2 text-[10px] uppercase text-amber-300">test</span>}
                  </h3>
                  <Notes text={n.body} />
                </article>
              ))}
            </div>
          )}
        </Panel>
        <Panel
          title="Sauvegardes de la base"
          right={
            <Button onClick={() => api("hub/backups", {}).then(() => (setFlash("Sauvegarde faite."), backups.reload())).catch((e: Error) => setFlash(e.message))}>
              <Database className="w-4 h-4" /> Sauvegarder maintenant
            </Button>
          }
        >
          {!backups.data ? (
            <Loading error={backups.error} />
          ) : backups.data.length ? (
            <ul className="text-sm divide-y divide-white/[0.06]">
              {backups.data.map((b) => (
                <li key={b.name} className="py-1.5 flex gap-3">
                  <span className="truncate flex-1">{b.name}</span>
                  <span className="text-zinc-500 text-xs">{(b.size / 1048576).toFixed(1)} Mo</span>
                  <span className="text-zinc-500 text-xs w-28 text-right">{dateTime(b.at)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">Aucune pour l'instant : la première se fera à la prochaine mise en production.</p>
          )}
          <p className="text-xs text-zinc-500 mt-2">Les 15 plus récentes sont gardées, dans data/backups sur le serveur. Pour en remettre une, demande-le (le serveur doit être arrêté).</p>
        </Panel>
      </div>
      {ask && (
        <ConfirmDialog
          title={ask.action === "prod" ? "Mise en production" : "Retour en arrière"}
          text={<p>{ask.action === "prod" ? `Mettre ${ask.version} en production : tous les joueurs la recevront.` : `Revenir à ${ask.version} en production.`} La base est sauvegardée juste avant.</p>}
          action={(password) => request(ask.action, ask.version, password)}
          onDone={() => setAsk(null)}
          onClose={() => setAsk(null)}
        />
      )}
    </div>
  );
}

/** The CHANGELOG's few markdown habits: ### headings, - lists, **bold** */
function Notes({ text }: { text: string }) {
  const bold = (t: string): ReactNode[] => t.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i} className="text-zinc-100">{part}</b> : part));
  return (
    <div className="text-sm text-zinc-300 space-y-1 mt-1">
      {text.split("\n").map((line, i) =>
        line.startsWith("### ") ? (
          <p key={i} className="text-xs uppercase tracking-wide text-zinc-500 pt-1">
            {line.slice(4)}
          </p>
        ) : line.trimStart().startsWith("- ") ? (
          <p key={i} className={`pl-3 -indent-3 ${line.startsWith(" ") ? "ml-4" : ""}`}>
            • {bold(line.trimStart().slice(2))}
          </p>
        ) : line.trim() ? (
          <p key={i}>{bold(line)}</p>
        ) : null,
      )}
    </div>
  );
}
