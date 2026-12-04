import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, Github, Loader2, LogOut, ShieldCheck, Trash2, X } from "lucide-react";
import {
  unlinkProvider,
  deleteAccount,
  exportAccount,
  fetchProviders,
  logout,
  pollLogin,
  startLogin,
  type Account,
  type AuthProvider,
  type PendingLogin,
} from "../bridge/account";
import { isDesktop } from "../bridge/native";
import { loadJson, saveJson } from "../bridge/storage";
import { Btn, Card } from "./ui";

/** Google's "G", in its own colours (their sign-in guidelines ask for it on the button) */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="w-4 h-4 shrink-0 rounded-sm bg-white p-[1px]" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.8 6.1C12.3 13.6 17.6 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.8l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.4 0-11.8-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

const LOGIN_MINUTES = 10;
const UPCOMING = ["Discord", "Google"];
const LABEL: Record<string, string> = { github: "GitHub", discord: "Discord", google: "Google" };

/** Waits for the browser sign-in, with the code to compare. */
function LoginWaiting({
  login,
  serverUrl,
  onDone,
  onCancel,
}: {
  login: PendingLogin;
  serverUrl: string;
  onDone: (a: Account) => void;
  onCancel: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const started = Date.now();
    let stop = false;
    const tick = async () => {
      if (stop) return;
      if (Date.now() - started > LOGIN_MINUTES * 60_000) {
        setError("La connexion a expiré : recommence.");
        return;
      }
      try {
        const account = await pollLogin(serverUrl, login);
        if (account) return onDone(account);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Connexion impossible.");
        return;
      }
      setTimeout(() => void tick(), 2000);
    };
    void tick();
    return () => {
      stop = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [login]);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Connexion">
      <Card className="max-w-md w-full space-y-4 !bg-zinc-900 text-center">
        <div className="flex justify-end -mb-2">
          <button type="button" title="Annuler" className="p-1.5 rounded-lg hover:bg-zinc-800" onClick={onCancel}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <h2 className="text-xl font-bold text-white">Termine la connexion dans ton navigateur</h2>
        <p className="text-sm text-zinc-300">Une page s'est ouverte. Après t'être connecté, vérifie qu'elle affiche bien ce code :</p>
        <p className="font-mono text-3xl font-bold tracking-[0.15em] text-amber-400">{login.code}</p>
        {error ? (
          <p className="text-sm text-red-300">{error}</p>
        ) : (
          <p className="text-sm text-zinc-400 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> En attente de ta confirmation...
          </p>
        )}
        <div className="flex gap-2 justify-center">
          {isDesktop && (
            <Btn
              onClick={() => {
                void import("@tauri-apps/plugin-opener").then(({ openUrl }) => openUrl(login.url));
              }}
            >
              <ExternalLink className="w-4 h-4" /> Rouvrir la page
            </Btn>
          )}
          <Btn kind="ghost" onClick={onCancel}>
            Annuler
          </Btn>
        </div>
      </Card>
    </div>
  );
}

/**
 * The optional GambitLab account, in the profile. Signed out: why it exists and the sign-in
 * buttons. Signed in: the linked accounts and every control the player has over their data.
 */
export function AccountCard({
  serverUrl,
  name,
  account,
  onChange,
  notice = null,
}: {
  serverUrl: string;
  /** App pseudo, kept as the name of a new account */
  name: string;
  account: Account | null;
  onChange: (a: Account | null) => void;
  notice?: string | null;
}) {
  const [providers, setProviders] = useState<AuthProvider[] | null>(null);
  const [pending, setPending] = useState<PendingLogin | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(notice);
  useEffect(() => {
    setMessage(notice);
  }, [notice]);
  const mounted = useRef(true);
  useEffect(() => () => void (mounted.current = false), []);

  useEffect(() => {
    fetchProviders(serverUrl).then(setProviders, () => setProviders([]));
  }, [serverUrl]);

  const run = async (label: string, action: () => Promise<void>) => {
    setBusy(true);
    setMessage(null);
    try {
      await action();
    } catch (err) {
      setMessage(`${label} impossible : ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      if (mounted.current) setBusy(false);
    }
  };

  if (!account) {
    return (
      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-white">Compte GambitLab</h2>
          <span className="text-xs px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300">gratuit</span>
        </div>
        <p className="text-sm text-zinc-400">
          Pour jouer contre les bots, créer des salles, ajouter tes amis et les inviter. Pas de mot de passe : tu te
          connectes avec un compte que tu as déjà. Tes parties restent sur ton appareil.
        </p>
        <div className="flex flex-wrap gap-2">
          {providers === null ? (
            <p className="text-sm text-zinc-500">Chargement...</p>
          ) : providers.length === 0 ? (
            <p className="text-sm text-zinc-500">La connexion n'est pas disponible sur ce serveur pour l'instant.</p>
          ) : (
            providers.map((p) => (
              <Btn
                key={p.id}
                kind="primary"
                disabled={busy}
                onClick={() =>
                  void run("Connexion", async () => {
                    const login = await startLogin(serverUrl, p.id, name);
                    if (isDesktop) setPending(login);
                  })
                }
              >
                {p.id === "github" && <Github className="w-4 h-4" />}
                {p.id === "google" && <GoogleMark />} Se connecter avec {p.label}
              </Btn>
            ))
          )}
          {providers?.length !== 0 &&
            UPCOMING.filter((l) => !providers?.some((p) => p.label === l)).map((label) => (
              <Btn key={label} disabled onClick={() => {}}>
                {label} (bientôt)
              </Btn>
            ))}
        </div>
        {message && <p className="text-sm text-red-300">{message}</p>}
        {pending && (
          <LoginWaiting
            login={pending}
            serverUrl={serverUrl}
            onCancel={() => setPending(null)}
            onDone={(a) => {
              setPending(null);
              onChange(a);
            }}
          />
        )}
      </Card>
    );
  }

  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald-400" />
        <h2 className="font-bold text-white">Compte GambitLab</h2>
      </div>
      <p className="text-sm text-zinc-300">
        Connecté en tant que <strong className="text-white">{account.name}</strong>
      </p>
      <div className="space-y-1.5">
        <p className="text-xs uppercase tracking-wide text-zinc-500">Comptes liés</p>
        {account.identities.map((i) => (
          <div key={i.provider} className="flex items-center justify-between gap-2 rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm">
            <span className="inline-flex items-center gap-2 min-w-0 text-zinc-200">
              {i.provider === "github" && <Github className="w-4 h-4 shrink-0" />}
              <span className="truncate">
                {LABEL[i.provider] ?? i.provider} : <strong className="text-white">{i.login}</strong>
              </span>
            </span>
            {account.identities.length > 1 && (
              <button
                type="button"
                disabled={busy}
                className="text-xs text-zinc-400 hover:text-red-300 underline underline-offset-4 shrink-0"
                onClick={() => {
                  if (!window.confirm(`Délier ton compte ${LABEL[i.provider] ?? i.provider} ? Tu ne pourras plus te connecter avec lui.`)) return;
                  void run("Déliaison", async () => onChange(await unlinkProvider(serverUrl, i.provider)));
                }}
              >
                Délier
              </button>
            )}
          </div>
        ))}
      </div>
      {(() => {
        const linked = new Set(account.identities.map((i) => i.provider));
        const available = (providers ?? []).filter((p) => !linked.has(p.id));
        const upcoming = UPCOMING.filter((l) => !linked.has(l.toLowerCase()) && !available.some((p) => p.label === l));
        if (!available.length && !upcoming.length) return null;
        return (
          <div className="space-y-1.5">
            <p className="text-xs text-zinc-400">
              Lie un autre compte : si tu perds l'accès à l'un, tu te connectes avec l'autre.
            </p>
            <div className="flex flex-wrap gap-2">
              {available.map((p) => (
                <Btn
                  key={p.id}
                  disabled={busy}
                  onClick={() =>
                    void run("Liaison", async () => {
                      const login = await startLogin(serverUrl, p.id, name, true);
                      if (isDesktop) setPending(login);
                    })
                  }
                >
                  Lier {p.label}
                </Btn>
              ))}
              {upcoming.map((label) => (
                <Btn key={label} disabled onClick={() => {}}>
                  Lier {label} (bientôt)
                </Btn>
              ))}
            </div>
          </div>
        );
      })()}
      {pending && (
        <LoginWaiting
          login={pending}
          serverUrl={serverUrl}
          onCancel={() => setPending(null)}
          onDone={(a) => {
            setPending(null);
            onChange(a);
            setMessage("Compte lié.");
          }}
        />
      )}
      <p className="text-xs text-zinc-500">
        Tes parties, leurs analyses, ton profil et tes réglages sont sauvegardés avec ton compte : connecte-toi sur un autre appareil pour tout retrouver. Ton compte sert aussi pour tes amis, leurs messages et les invitations à jouer.
      </p>
      <div className="grid sm:grid-cols-2 gap-2">
        <Btn disabled={busy} onClick={() => void run("Déconnexion", async () => (await logout(serverUrl), onChange(null)))}>
          <LogOut className="w-4 h-4" /> Se déconnecter
        </Btn>
        <Btn
          disabled={busy}
          onClick={() => {
            if (!window.confirm("Déconnecter tous tes appareils (ordinateurs, téléphones, navigateurs) ?")) return;
            void run("Déconnexion", async () => (await logout(serverUrl, true), onChange(null)));
          }}
        >
          <LogOut className="w-4 h-4" /> Déconnecter tous mes appareils
        </Btn>
        <Btn
          disabled={busy}
          onClick={() =>
            void run("Export", async () => {
              const data = await exportAccount(serverUrl);
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(blob);
              a.download = "gambitlab-compte.json";
              a.click();
              URL.revokeObjectURL(a.href);
              setMessage("Données du compte téléchargées.");
            })
          }
        >
          <Download className="w-4 h-4" /> Télécharger mes données
        </Btn>
        <Btn
          kind="danger"
          disabled={busy}
          onClick={() => {
            if (!window.confirm("Supprimer ton compte GambitLab ? C'est définitif. Tes parties, sur cet appareil, ne sont pas touchées.")) return;
            void run("Suppression", async () => (await deleteAccount(serverUrl), onChange(null)));
          }}
        >
          <Trash2 className="w-4 h-4" /> Supprimer mon compte
        </Btn>
      </div>
      {message && <p className="text-sm text-zinc-300">{message}</p>}
    </Card>
  );
}

const PROMPT_KEY = "gambitlab_login_prompt_v1";
const LATER_DAYS = 30;
/** Not shown again for a while after "Plus tard", never after "Ne plus me le proposer". */
export function shouldPromptLogin(): boolean {
  const seen = loadJson<{ never?: boolean; laterAt?: number }>(PROMPT_KEY);
  if (seen?.never) return false;
  return !seen?.laterAt || Date.now() - seen.laterAt > LATER_DAYS * 86_400_000;
}

/** Shown on arrival to players without an account: why, the sign-in buttons, and how to skip it. */
export function LoginPrompt({
  serverUrl,
  name,
  onClose,
  onSignedIn,
  reason,
}: {
  serverUrl: string;
  name: string;
  onClose: () => void;
  onSignedIn: (a: Account) => void;
  /** Asked because an action needs an account (bots, creating a room): said, and no "never again" */
  reason?: string;
}) {
  const [providers, setProviders] = useState<AuthProvider[] | null>(null);
  const [pending, setPending] = useState<PendingLogin | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    fetchProviders(serverUrl).then(
      (p) => (p.length ? setProviders(p) : onClose()),
      () => onClose(),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverUrl]);
  const skip = (never: boolean) => {
    saveJson(PROMPT_KEY, never ? { never: true } : { laterAt: Date.now() });
    onClose();
  };
  if (!providers) return null;
  if (pending) {
    return (
      <LoginWaiting
        login={pending}
        serverUrl={serverUrl}
        onCancel={() => setPending(null)}
        onDone={(a) => {
          saveJson(PROMPT_KEY, { never: true });
          onSignedIn(a);
        }}
      />
    );
  }
  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Se connecter">
      <Card className="max-w-md w-full space-y-4 !bg-zinc-900">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-bold text-white">{reason ? "Connecte-toi pour continuer" : "Crée ton compte GambitLab"}</h2>
          <button type="button" title="Plus tard" className="p-1.5 rounded-lg hover:bg-zinc-800" onClick={() => skip(false)}>
            <X className="w-4 h-4" />
          </button>
        </div>
        {reason && <p className="text-sm text-amber-200">{reason}</p>}
        <ul className="text-sm text-zinc-300 space-y-1.5 list-disc pl-5">
          <li>Joue contre les bots, crée des salles, ajoute tes amis et invite-les à jouer.</li>
          <li>Pas de mot de passe : tu te connectes avec un compte que tu as déjà. Gratuit.</li>
          <li>Sans compte, tu peux rejoindre la salle d'un ami avec son code et analyser tes parties. Tes parties restent sur ton appareil.</li>
        </ul>
        <div className="grid gap-2">
          {providers.map((p) => (
            <Btn
              key={p.id}
              kind="primary"
              onClick={() =>
                void startLogin(serverUrl, p.id, name).then(
                  (login) => isDesktop && setPending(login),
                  (err) => setError(err instanceof Error ? err.message : String(err)),
                )
              }
            >
              {p.id === "github" && <Github className="w-4 h-4" />} Se connecter avec {p.label}
            </Btn>
          ))}
        </div>
        {error && <p className="text-sm text-red-300">{error}</p>}
        {reason ? (
          <button type="button" className="text-sm text-zinc-400 hover:text-white underline underline-offset-4" onClick={onClose}>
            Annuler
          </button>
        ) : (
          <div className="flex justify-between gap-2 text-sm">
            <button type="button" className="text-zinc-400 hover:text-white underline underline-offset-4" onClick={() => skip(false)}>
              Plus tard
            </button>
            <button type="button" className="text-zinc-500 hover:text-white underline underline-offset-4" onClick={() => skip(true)}>
              Ne plus me le proposer
            </button>
          </div>
        )}
        <p className="text-xs text-zinc-500">Tu pourras toujours te connecter depuis ton profil.</p>
      </Card>
    </div>
  );
}
