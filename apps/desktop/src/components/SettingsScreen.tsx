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
import { Volume2 } from "lucide-react";
import { soundEngine } from "../audio/sounds";
import { BoardPreview } from "./BoardPreview";
import { Btn, Card, Field, INPUT, Slider, Toggle } from "./ui";
import { CSS_SET_PREVIEWS } from "./piecePreviews";

/** A white knight and a black king of a piece set, on two squares, for the picker */
function SetPreview({ id }: { id: AppSettings["pieceSet"] }) {
  const src = (code: "wN" | "bK") =>
    id === "net" || id === "classic" ? CSS_SET_PREVIEWS[id][code] : `${import.meta.env.BASE_URL}pieces/${id}/${code}.svg`;
  return (
    <span className="flex shrink-0 rounded-md overflow-hidden" aria-hidden="true">
      <img src={src("wN")} alt="" className="w-8 h-8 p-0.5 bg-[#5a5a62]" />
      <img src={src("bK")} alt="" className="w-8 h-8 p-0.5 bg-[#ede6d6]" />
    </span>
  );
}

const TABS = ["Échiquier", "Partie", "Son", "Coach IA", "Données"] as const;

export function SettingsScreen({
  settings,
  update,
  serverUrl,
  byokApiKey,
  setByokApiKey,
  onGamesChanged,
  initialTab,
}: {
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
    <div className="py-2">
      <span className="flex justify-between gap-3 text-sm text-zinc-100">
        {label} <strong className="text-white tabular-nums">{text}</strong>
      </span>
      <Slider label={label} min={min} max={max} step={step} value={value} onChange={set} />
    </div>
  );

  return (
    <div className={`${tab === "Échiquier" ? "max-w-5xl" : "max-w-3xl"} w-full mx-auto px-4 lg:px-6 py-5 lg:py-8 space-y-5`}>
      <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Paramètres</h1>
      <div className="!mt-0 sm:!mt-5 flex gap-1.5 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none]" role="group" aria-label="Rubriques">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`shrink-0 whitespace-nowrap px-3.5 h-10 rounded-xl text-sm font-semibold transition-colors ${
              tab === t ? "bg-amber-500 text-white" : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className={tab === "Échiquier" ? "grid gap-4 lg:gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] items-start" : ""}>
      {tab === "Échiquier" && (
        <div className="lg:order-2 sticky top-0 lg:top-6 z-20 [@media(max-height:600px)]:static -mx-4 px-4 py-3 lg:m-0 lg:p-4 bg-zinc-950 lg:bg-zinc-900/80 border-b lg:border border-white/10 lg:rounded-2xl">
          <BoardPreview settings={settings} />
        </div>
      )}
      <Card>
        {tab === "Échiquier" && (
          <>
            <fieldset className="pb-4 space-y-2.5">
              <legend className="text-sm font-semibold text-white">Couleurs du plateau</legend>
              <div className="grid grid-cols-4 gap-2">
                {BOARD_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={settings.boardTheme === t.id}
                    onClick={() => update({ boardTheme: t.id })}
                    className={`min-w-0 flex flex-col rounded-xl p-1.5 border text-xs leading-tight text-center transition-colors ${
                      settings.boardTheme === t.id ? "border-amber-500 bg-amber-500/10 text-white font-semibold" : "border-white/10 text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    <span className="w-full grid grid-cols-2 aspect-[2/1] rounded-md overflow-hidden mb-1.5">
                      <span style={{ background: t.light }} />
                      <span style={{ background: t.dark }} />
                    </span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="pb-3 space-y-2.5">
              <legend className="text-sm font-semibold text-white">Pièces</legend>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ["net", "Net", "Gras, lisible partout"],
                    ["classic", "Classique", "Traits fins"],
                    ["merida", "Merida", "Le style des livres d'échecs"],
                    ["chessnut", "Chessnut", "Moderne, contrasté"],
                    ["celtic", "Celtique", "Élégant, ombré"],
                    ["fantasy", "Fantaisie", "Détaillé, médiéval"],
                    ["spatial", "Spatial", "Lignes effilées"],
                    ["papercut", "Papier", "Doux, découpé"],
                    ["mpchess", "Minimal", "Silhouettes pleines"],
                  ] as const
                ).map(([id, label, hint]) => (
                  <button
                    key={id}
                    type="button"
                    title={hint}
                    aria-pressed={settings.pieceSet === id}
                    onClick={() => update({ pieceSet: id })}
                    className={`min-w-0 rounded-xl p-2 border flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 text-xs sm:text-sm transition-colors ${
                      settings.pieceSet === id ? "border-amber-500 bg-amber-500/10 text-white font-semibold" : "border-white/10 text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    <SetPreview id={id} />
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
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
            <div className="flex flex-wrap items-center gap-2 pt-3">
              <span className="mr-1 text-sm text-zinc-300">Écouter</span>
              {(
                [
                  ["Un coup", () => soundEngine.playMove()],
                  ["Une prise", () => soundEngine.playCapture()],
                  ["Un échec", () => soundEngine.playCheck()],
                ] as const
              ).map(([label, play]) => (
                <Btn key={label} disabled={settings.muted} onClick={play}>
                  <Volume2 className="w-4 h-4" /> {label}
                </Btn>
              ))}
            </div>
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
            {message && <p role="status" className="text-sm text-amber-300">{message}</p>}
          </div>
        )}
      </Card>
      </div>
      <p className="text-sm text-zinc-400">Chaque réglage s'enregistre tout seul sur cet appareil.</p>
    </div>
  );
}
