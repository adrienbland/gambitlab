import { useRef, useState, type ReactNode } from "react";
import { BOT_PLAYSTYLE_CATALOG, type AIProviderMode, type BotPlaystyle } from "@gambitlab/protocol";
import {
  clearSavedGames,
  exportAllData,
  importAllData,
  setChannel,
  DEFAULT_SETTINGS,
  type AppSettings,
  type SavedGameRecord,
} from "../bridge/storage";
import { APP_VERSION } from "../bridge/identity";
import { channel, isTestUrl } from "../bridge/channel";
import { isDesktop } from "../bridge/native";
import { BOARD_THEMES } from "./Board2D";
import { Btn, Card, Field, INPUT, Toggle } from "./ui";
import { TutorialGuides } from "./tutorial/TutorialGuides";
import { CSS_SET_PREVIEWS } from "./piecePreviews";

/** A white knight and a black king of a piece set, on two squares, for the picker */
function SetPreview({ id }: { id: AppSettings["pieceSet"] }) {
  const src = (code: "wN" | "bK") =>
    id === "net" || id === "classic" ? CSS_SET_PREVIEWS[id][code] : `${import.meta.env.BASE_URL}pieces/${id}/${code}.svg`;
  return (
    <span className="flex shrink-0 rounded-md overflow-hidden" aria-hidden="true">
      <img src={src("wN")} alt="" className="w-8 h-8 p-0.5 bg-[#769656]" />
      <img src={src("bK")} alt="" className="w-8 h-8 p-0.5 bg-[#eeeed2]" />
    </span>
  );
}

const TABS = ["Échiquier", "Partie", "Son", "Coach IA", "Données", "Tuto"] as const;

export function SettingsScreen({
  settings,
  update,
  serverUrl,
  byokApiKey,
  setByokApiKey,
  onGamesChanged,
  initialTab,
  onStartTour,
}: {
  onStartTour?: () => void;
  /** Opens on this tab (the help button opens the Tuto) */
  initialTab?: string;
  settings: AppSettings;
  update: (patch: Partial<AppSettings>) => void;
  serverUrl: string;
  byokApiKey: string;
  setByokApiKey: (v: string) => void;
  onGamesChanged: (games: SavedGameRecord[]) => void;
}) {
  const [tab, setTab] = useState<(typeof TABS)[number]>(TABS.find((t) => t === initialTab) ?? "Échiquier");
  const [message, setMessage] = useState<string | null>(null);
  const [testUrl, setTestUrl] = useState(channel().url);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const range = (label: string, value: number, min: number, max: number, step: number, text: string, set: (v: number) => void): ReactNode => (
    <Field label={`${label} : ${text}`}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="w-full accent-amber-500"
      />
    </Field>
  );

  return (
    <div className={`${tab === "Tuto" ? "max-w-5xl" : "max-w-3xl"} w-full mx-auto px-4 py-8 space-y-4`}>
      <div>
        <h1 className="text-2xl font-bold text-white">Paramètres</h1>
        <p className="text-sm text-zinc-400">Enregistrés automatiquement sur cet appareil.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-3.5 py-2 rounded-xl text-sm ${
              tab === t ? "bg-amber-500 text-zinc-950 font-bold" : "bg-zinc-900 text-zinc-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <Card>
        {tab === "Échiquier" && (
          <>
            <div className="py-2 space-y-2">
              <span className="block text-sm text-zinc-100">Couleurs du plateau</span>
              <div className="flex flex-wrap gap-2">
                {BOARD_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => update({ boardTheme: t.id })}
                    className={`rounded-xl p-2 border text-xs ${
                      settings.boardTheme === t.id
                        ? "border-amber-500 text-amber-300"
                        : "border-zinc-800 text-zinc-400"
                    }`}
                  >
                    <span className="flex w-16 h-8 rounded overflow-hidden mb-1">
                      <span className="flex-1" style={{ background: t.light }} />
                      <span className="flex-1" style={{ background: t.dark }} />
                    </span>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="py-2 space-y-2">
              <span className="block text-sm text-zinc-100">Pièces</span>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["net", "Net", "gras, lisible partout"],
                    ["classic", "Classique", "traits fins"],
                    ["merida", "Merida", "le style des livres d'échecs"],
                    ["chessnut", "Chessnut", "moderne, contrasté"],
                    ["celtic", "Celtique", "élégant, ombré"],
                    ["fantasy", "Fantaisie", "détaillé, médiéval"],
                    ["spatial", "Spatial", "lignes effilées"],
                    ["papercut", "Papier", "doux, découpé"],
                    ["mpchess", "Minimal", "silhouettes pleines"],
                  ] as const
                ).map(([id, label, hint]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={settings.pieceSet === id}
                    onClick={() => update({ pieceSet: id })}
                    className={`rounded-xl px-3 py-2 border text-left flex items-center gap-2.5 ${
                      settings.pieceSet === id ? "border-amber-500 text-amber-300" : "border-zinc-800 text-zinc-300"
                    }`}
                  >
                    <SetPreview id={id} />
                    <span>
                      <span className="block text-sm font-semibold">{label}</span>
                      <span className="block text-xs text-zinc-500">{hint}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <Toggle label="Coordonnées (a-h, 1-8)" value={settings.coordinates} onChange={(v) => update({ coordinates: v })} />
            <Toggle label="Montrer les coups possibles" value={settings.showDests} onChange={(v) => update({ showDests: v })} />
            <Toggle label="Surligner le dernier coup" value={settings.highlightLastMove} onChange={(v) => update({ highlightLastMove: v })} />
            {range("Animation des pièces", settings.animationMs, 0, 400, 50, settings.animationMs ? `${settings.animationMs} ms` : "aucune", (v) => update({ animationMs: v }))}
            <Field label="Notation des coups">
              <select className={INPUT} value={settings.notation} onChange={(e) => update({ notation: e.target.value as "fr" | "en" })}>
                <option value="fr">Française (Cf3, Fxc6)</option>
                <option value="en">Anglaise (Nf3, Bxc6)</option>
              </select>
            </Field>
            <Toggle label="Flèche du coup joué en analyse" hint="Verte si le coup est bon, orange pour une imprécision, rouge pour une erreur" value={settings.moveArrows} onChange={(v) => update({ moveArrows: v })} />
            <Toggle label="Flèches quand le coach répond" hint="Coup conseillé, réponse probable et cases citées" value={settings.coachArrows} onChange={(v) => update({ coachArrows: v })} />
            <Toggle label="Flèche du meilleur coup pendant l'analyse libre" value={settings.showEngineArrows} onChange={(v) => update({ showEngineArrows: v })} />
          </>
        )}

        {tab === "Partie" && (
          <>
            {range("Force du bot par défaut", settings.botElo, 400, 3000, 50, `${settings.botElo} Elo`, (v) => update({ botElo: v }))}
            <Field label="Style du bot par défaut">
              <select className={INPUT} value={settings.botPlaystyle} onChange={(e) => update({ botPlaystyle: e.target.value as BotPlaystyle })}>
                {Object.values(BOT_PLAYSTYLE_CATALOG).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Vitesse de réponse du bot">
              <select className={INPUT} value={settings.botDelayMs} onChange={(e) => update({ botDelayMs: Number(e.target.value) })}>
                <option value={0}>Immédiate</option>
                <option value={700}>Naturelle</option>
                <option value={1600}>Posée</option>
              </select>
            </Field>
            <Toggle label="Barre d'évaluation pendant la partie" hint="Elle se met à jour une fois que le bot a répondu" value={settings.showEvalInMatch} onChange={(v) => update({ showEvalInMatch: v })} />
            <Toggle label="Le bot commente ses coups" value={settings.showBotChat} onChange={(v) => update({ showBotChat: v })} />
            <Toggle
              label="Messages du bot en grand, au-dessus de l'échiquier (menaces, échecs, pièces en prise)"
              value={settings.botChatTop !== false}
              onChange={(v) => update({ botChatTop: v })}
            />
            <Toggle
              label="Barre d'évaluation calme contre les bots (moins de grands sauts)"
              value={settings.calmBar !== false}
              onChange={(v) => update({ calmBar: v })}
            />
            <Toggle label="Promotion automatique en dame" value={settings.autoQueen} onChange={(v) => update({ autoQueen: v })} />
            <Toggle label="Coups en avance" hint="Joue pendant le tour de l'adversaire : ton coup part dès qu'il a joué" value={settings.premoves} onChange={(v) => update({ premoves: v })} />
            <Toggle label="Confirmer avant d'abandonner" value={settings.confirmResign} onChange={(v) => update({ confirmResign: v })} />
          </>
        )}

        {tab === "Son" && (
          <>
            <Toggle label="Sons activés" value={!settings.muted} onChange={(v) => update({ muted: !v })} />
            {range("Volume", settings.volume, 0, 1, 0.05, `${Math.round(settings.volume * 100)} %`, (v) => update({ volume: v }))}
          </>
        )}

        {tab === "Coach IA" && (
          <>
            <Field label="Serveur GambitLab">
              <input className={`${INPUT} font-mono`} value={serverUrl} onChange={(e) => update({ serverUrl: e.target.value || null })} />
            </Field>
            <Field label="Qui répond quand tu poses une question ?">
              <select className={INPUT} value={settings.aiMode} onChange={(e) => update({ aiMode: e.target.value as AIProviderMode })}>
                <option value="server_asus">Le serveur GambitLab (recommandé)</option>
                <option value="local_ollama">Ollama installé sur ce PC</option>
                <option value="byok_cloud">Ma clé API (OpenAI, Groq, OpenRouter...)</option>
                <option value="disabled">Personne, uniquement Stockfish</option>
              </select>
            </Field>
            {settings.aiMode === "local_ollama" && (
              <>
                <Field label="Adresse d'Ollama">
                  <input className={`${INPUT} font-mono`} value={settings.localOllamaUrl} onChange={(e) => update({ localOllamaUrl: e.target.value })} />
                </Field>
                <Field label="Modèle">
                  <input className={`${INPUT} font-mono`} value={settings.localModel} onChange={(e) => update({ localModel: e.target.value })} />
                </Field>
              </>
            )}
            {settings.aiMode === "byok_cloud" && (
              <>
                <Field label="Adresse de l'API">
                  <input className={`${INPUT} font-mono`} value={settings.byokBaseUrl} onChange={(e) => update({ byokBaseUrl: e.target.value })} />
                </Field>
                <Field label="Modèle">
                  <input className={`${INPUT} font-mono`} value={settings.byokModel} onChange={(e) => update({ byokModel: e.target.value })} />
                </Field>
                <Field label="Clé API (jamais enregistrée, à ressaisir à chaque ouverture)">
                  <input type="password" className={`${INPUT} font-mono`} value={byokApiKey} onChange={(e) => setByokApiKey(e.target.value)} />
                </Field>
              </>
            )}
          </>
        )}

        {tab === "Données" && (
          <div className="space-y-3">
            <p className="text-sm text-zinc-400">
              Parties, profil et réglages sont enregistrés sur cet appareil. La sauvegarde te permet
              de les garder dans un fichier ou de les transférer sur un autre PC.
              {isDesktop && " Elle va dans Documents, dossier GambitLab/Sauvegardes."}
            </p>
            <div className="flex flex-wrap gap-2">
              <Btn kind="primary" onClick={() => void exportAllData().then(setMessage, (e) => setMessage(String(e)))}>
                {isDesktop ? "Sauvegarder maintenant" : "Télécharger ma sauvegarde"}
              </Btn>
              <Btn onClick={() => fileRef.current?.click()}>Restaurer une sauvegarde</Btn>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
              <Btn onClick={() => {
                const { chesscom, name, avatar, avatarColor, bio, favoriteOpening } = settings;
                update({ ...DEFAULT_SETTINGS, chesscom, name, avatar, avatarColor, bio, favoriteOpening });
                setMessage("Réglages par défaut rétablis (profil conservé).");
              }}>
                Réglages par défaut
              </Btn>
              <Btn
                kind="danger"
                onClick={() => {
                  if (!window.confirm("Supprimer toutes les parties enregistrées ? C'est définitif.")) return;
                  clearSavedGames();
                  onGamesChanged([]);
                  setMessage("Parties supprimées.");
                }}
              >
                Supprimer toutes mes parties
              </Btn>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                try {
                  const data = importAllData(await file.text());
                  update(data.settings);
                  onGamesChanged(data.games);
                  setMessage(`Sauvegarde restaurée (${data.games.length} parties).`);
                } catch (err) {
                  setMessage(err instanceof Error ? err.message : "Fichier illisible.");
                }
              }}
            />
            {isDesktop && (
              <div className="space-y-2 pt-3 border-t border-white/10">
                <span className="block text-sm text-zinc-100">
                  Canal de test {channel().test ? "(actif)" : ""}
                </span>
                <p className="text-xs text-zinc-500">
                  Reçoit les versions d'essai et utilise un autre serveur. Les parties y sont séparées des vraies. En revenant au canal normal, l'app propose de réinstaller la version des autres joueurs.
                </p>
                {channel().test ? (
                  <Btn onClick={() => void setChannel({ test: false, url: channel().url })}>Revenir au canal normal</Btn>
                ) : (
                  <div className="flex gap-2">
                    <input
                      className={`${INPUT} font-mono`}
                      placeholder="Adresse du serveur de test"
                      value={testUrl}
                      onChange={(e) => setTestUrl(e.target.value)}
                    />
                    <Btn
                      disabled={!isTestUrl(testUrl.trim())}
                      onClick={() => void setChannel({ test: true, url: testUrl.trim() })}
                    >
                      Activer
                    </Btn>
                  </div>
                )}
              </div>
            )}
            <p className="text-xs text-zinc-500">
              Version {APP_VERSION}. Confidentialité et licences : gambitlab.fr
            </p>
            {message && <p className="text-sm text-amber-300">{message}</p>}
          </div>
        )}
        {tab === "Tuto" && <TutorialGuides onStartTour={onStartTour} />}
      </Card>
    </div>
  );
}
