import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Cpu,
  FlaskConical,
  FlipVertical2,
  RotateCcw,
  Settings,
  Sparkles,
  Users,
  Wifi,
  WifiOff,
} from "lucide-react";
import { GameTree, type GameNode } from "@gambitlab/chess-core";
import { askCoach } from "@gambitlab/ai-coach";
import {
  BOT_PLAYSTYLE_CATALOG,
  type AIProviderMode,
  type BotPlaystyle,
  type ServerHealthStatus,
  type ServerWsEvent,
} from "@gambitlab/protocol";
import { Board2D, type BoardTheme } from "./components/Board2D";
import { detectRuntime, resolveDefaultServerUrl, resolveWsUrl } from "./bridge/platform";

type StudioTab = "lab" | "bots" | "multiplayer" | "settings";

export function App() {
  const runtime = useMemo(() => detectRuntime(), []);
  const [activeTab, setActiveTab] = useState<StudioTab>("lab");

  // Chess GameTree state (for Lab & Variations)
  const treeRef = useRef<GameTree>(new GameTree());
  const [treeVersion, setTreeVersion] = useState(0);
  const bumpTree = useCallback(() => setTreeVersion((v) => v + 1), []);

  const [orientation, setOrientation] = useState<"white" | "black">("white");
  const [boardTheme, setBoardTheme] = useState<BoardTheme>("emerald");
  const [pgnInput, setPgnInput] = useState(
    "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7",
  );

  // Bot configurator state (Elo x Playstyle)
  const [botEngine, setBotEngine] = useState<"maia2" | "stockfish17">("maia2");
  const [botElo, setBotElo] = useState<number>(1500);
  const [botAdaptive, setBotAdaptive] = useState<boolean>(false);
  const [botPlaystyle, setBotPlaystyle] = useState<BotPlaystyle>("aggressive");

  // AI Coach & Settings state
  const [serverUrl, setServerUrl] = useState<string>(() => resolveDefaultServerUrl());
  const [aiMode, setAiMode] = useState<AIProviderMode>("server_asus");
  const [localOllamaUrl, setLocalOllamaUrl] = useState("http://127.0.0.1:11434");
  const [localModel, setLocalModel] = useState("qwen2.5:7b");
  const [byokBaseUrl, setByokBaseUrl] = useState("https://api.openai.com/v1");
  const [byokModel, setByokModel] = useState("gpt-4o-mini");
  const [byokApiKey, setByokApiKey] = useState("");

  const [coachQuestion, setCoachQuestion] = useState("");
  const [coachReply, setCoachReply] = useState<string | null>(null);
  const [coachLoading, setCoachLoading] = useState(false);

  // Backend health polling
  const [health, setHealth] = useState<ServerHealthStatus | null>(null);

  // Live Multiplayer WebSocket room state
  const wsRef = useRef<WebSocket | null>(null);
  const [playerName, setPlayerName] = useState("Adrien");
  const [roomCodeInput, setRoomCodeInput] = useState("");
  const [liveRoom, setLiveRoom] = useState<Extract<ServerWsEvent, { type: "room_state" }> | null>(
    null,
  );
  const [wsError, setWsError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      try {
        const res = await fetch(`${serverUrl.replace(/\/$/, "")}/api/health`);
        if (!res.ok) throw new Error("bad status");
        const data = (await res.json()) as ServerHealthStatus;
        if (!cancelled) setHealth(data);
      } catch {
        if (!cancelled) setHealth(null);
      }
    };
    void poll();
    const id = setInterval(() => void poll(), 8000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [serverUrl]);

  // Keyboard navigation in Lab
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        activeTab !== "lab"
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        treeRef.current.goBack();
        bumpTree();
      } else if (e.key === "ArrowRight") {
        treeRef.current.goForward();
        bumpTree();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, bumpTree]);

  // Derived board state (switches between Lab GameTree and Live Multiplayer Room)
  const activeTree = useMemo(() => {
    if (activeTab === "multiplayer" && liveRoom) {
      const mpTree = new GameTree();
      for (const uci of liveRoom.movesUci) {
        mpTree.playUci(uci);
      }
      return mpTree;
    }
    return treeRef.current;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, liveRoom, treeVersion]);

  const currentNode = activeTree.current;
  const status = activeTree.getStatus();
  const dests = activeTree.getLegalDests();
  const lastMove = useMemo((): [string, string] | undefined => {
    if (!currentNode.uci || currentNode.uci.length < 4) return undefined;
    return [currentNode.uci.slice(0, 2), currentNode.uci.slice(2, 4)];
  }, [currentNode.uci]);

  const handleBoardMove = useCallback(
    (uci: string) => {
      if (activeTab === "multiplayer" && liveRoom) {
        wsRef.current?.send(
          JSON.stringify({
            type: "make_move",
            roomCode: liveRoom.roomCode,
            uci,
          }),
        );
        return;
      }
      treeRef.current.playUci(uci);
      bumpTree();
    },
    [activeTab, liveRoom, bumpTree],
  );

  const handleLoadPgn = () => {
    const fresh = new GameTree();
    fresh.loadPgnMoves(pgnInput);
    treeRef.current = fresh;
    bumpTree();
  };

  const handleResetBoard = () => {
    treeRef.current = new GameTree();
    bumpTree();
  };

  const handleAskCoach = async (hintLevel?: 1 | 2 | 3) => {
    setCoachLoading(true);
    setWsError(null);
    try {
      const response = await askCoach(
        {
          fen: currentNode.fen,
          lastMoveSan: currentNode.san ?? undefined,
          question:
            coachQuestion.trim() ||
            (hintLevel
              ? "Donne-moi un indice adapté pour le camp au trait."
              : "Analyse brièvement les plans des deux camps dans cette position."),
          hintLevel,
        },
        {
          mode: aiMode,
          serverBaseUrl: serverUrl,
          localOllamaUrl,
          localModel,
          byokBaseUrl,
          byokModel,
          byokApiKey,
        },
      );
      setCoachReply(`[${response.model}] ${response.explanation}`);
    } catch (err) {
      setCoachReply(
        err instanceof Error ? `Erreur Coach IA : ${err.message}` : "Erreur inconnue Coach IA.",
      );
    } finally {
      setCoachLoading(false);
    }
  };

  const ensureWsConnected = (): Promise<WebSocket> =>
    new Promise((resolve, reject) => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        resolve(wsRef.current);
        return;
      }
      const ws = new WebSocket(resolveWsUrl(serverUrl));
      wsRef.current = ws;
      ws.onmessage = (msg) => {
        try {
          const evt = JSON.parse(String(msg.data)) as ServerWsEvent;
          if (evt.type === "room_state") {
            setLiveRoom(evt);
            setWsError(null);
          } else if (evt.type === "error") {
            setWsError(evt.message);
          }
        } catch {
          // ignore malformed messages
        }
      };
      ws.onopen = () => resolve(ws);
      ws.onerror = () => reject(new Error("Impossible de joindre le WebSocket serveur."));
    });

  const handleCreateRoom = async () => {
    try {
      const ws = await ensureWsConnected();
      ws.send(
        JSON.stringify({
          type: "create_room",
          playerName: playerName.trim() || "Joueur 1",
          initialSeconds: 600,
          incrementSeconds: 0,
        }),
      );
    } catch (err) {
      setWsError(err instanceof Error ? err.message : "Erreur WebSocket");
    }
  };

  const handleJoinRoom = async () => {
    if (!roomCodeInput.trim()) return;
    try {
      const ws = await ensureWsConnected();
      ws.send(
        JSON.stringify({
          type: "join_room",
          roomCode: roomCodeInput.trim().toUpperCase(),
          playerName: playerName.trim() || "Joueur 2",
        }),
      );
    } catch (err) {
      setWsError(err instanceof Error ? err.message : "Erreur WebSocket");
    }
  };

  const renderSequenceFromParent = (parentId: string, forceMoveNo = false): JSX.Element | null => {
    const parent = treeRef.current.getNode(parentId);
    if (!parent || parent.children.length === 0) return null;
    const [mainId, ...siblingVariations] = parent.children;
    const mainNode = treeRef.current.getNode(mainId!);
    if (!mainNode || !mainNode.san) return null;

    const isSelected = mainNode.id === currentNode.id;
    const moveNumber = Math.ceil(mainNode.ply / 2);
    const label =
      mainNode.ply % 2 === 1
        ? `${moveNumber}. ${mainNode.san}`
        : forceMoveNo
          ? `${moveNumber}... ${mainNode.san}`
          : mainNode.san;

    return (
      <span key={mainNode.id} className="inline">
        <button
          type="button"
          onClick={() => {
            treeRef.current.selectNode(mainNode.id);
            bumpTree();
          }}
          className={`px-1.5 py-0.5 rounded text-xs font-medium transition ${
            isSelected
              ? "bg-amber-500 text-zinc-950 font-semibold"
              : "text-zinc-200 hover:bg-zinc-800"
          }`}
        >
          {label}
        </button>{" "}
        {siblingVariations.map((varId) => {
          const vNode = treeRef.current.getNode(varId);
          if (!vNode || !vNode.san) return null;
          const vSelected = vNode.id === currentNode.id;
          const vMoveNo = Math.ceil(vNode.ply / 2);
          const vLabel =
            vNode.ply % 2 === 1 ? `${vMoveNo}. ${vNode.san}` : `${vMoveNo}... ${vNode.san}`;
          return (
            <span
              key={varId}
              className="inline-block my-1 ml-1 mr-1.5 pl-2 border-l-2 border-amber-500/40 text-zinc-400 text-xs"
            >
              (
              <button
                type="button"
                onClick={() => {
                  treeRef.current.selectNode(vNode.id);
                  bumpTree();
                }}
                className={`px-1 py-0.5 rounded ${
                  vSelected ? "bg-amber-500 text-zinc-950 font-semibold" : "hover:text-zinc-100"
                }`}
              >
                {vLabel}
              </button>{" "}
              {renderSequenceFromParent(vNode.id, false)})
            </span>
          );
        })}
        {renderSequenceFromParent(mainNode.id, siblingVariations.length > 0)}
      </span>
    );
  };

  const selectedPlaystyleMeta = BOT_PLAYSTYLE_CATALOG[botPlaystyle];

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      {/* Top Studio Header */}
      <header className="h-14 border-b border-zinc-800/80 bg-zinc-900/60 backdrop-blur px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 font-black flex items-center justify-center shadow">
            ♞
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-base">GambitLab</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                v0.1.0 • Phase 0
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300">
            {runtime === "tauri_desktop" ? "🖥️ App Native Tauri" : "🌐 Mode Web Miroir (Live)"}
          </span>

          <span
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${
              health
                ? "bg-emerald-950/60 border-emerald-800/60 text-emerald-300"
                : "bg-red-950/60 border-red-800/60 text-red-300"
            }`}
          >
            {health ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {health ? "Serveur ASUS :4100 OK" : "Serveur :4100 Hors-ligne"}
          </span>

          {health && (
            <span
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${
                health.ollamaAvailable
                  ? "bg-amber-950/50 border-amber-800/60 text-amber-300"
                  : "bg-zinc-900 border-zinc-800 text-zinc-400"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              {health.ollamaAvailable ? `RTX 2070 (${health.ollamaModel})` : "Ollama inactif"}
            </span>
          )}
        </div>
      </header>

      {/* Main Studio Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Navigation Rail */}
        <nav className="lg:w-56 border-b lg:border-b-0 lg:border-r border-zinc-800/80 bg-zinc-900/30 p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
          <NavButton
            active={activeTab === "lab"}
            onClick={() => setActiveTab("lab")}
            icon={<FlaskConical className="w-4 h-4" />}
            label="Laboratoire & Analyse"
          />
          <NavButton
            active={activeTab === "bots"}
            onClick={() => setActiveTab("bots")}
            icon={<Bot className="w-4 h-4" />}
            label="Bots (Elo × Style)"
          />
          <NavButton
            active={activeTab === "multiplayer"}
            onClick={() => setActiveTab("multiplayer")}
            icon={<Users className="w-4 h-4" />}
            label="Multijoueur Live"
          />
          <NavButton
            active={activeTab === "settings"}
            onClick={() => setActiveTab("settings")}
            icon={<Settings className="w-4 h-4" />}
            label="Paramètres & IA"
          />
        </nav>

        {/* Center Viewport (Board + Toolbar) */}
        <main className="flex-1 p-4 lg:p-6 flex flex-col items-center justify-center gap-4">
          <div className="w-full max-w-[540px] flex items-center justify-between text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  status.turn === "white" ? "bg-white" : "bg-zinc-600 ring-1 ring-white/40"
                }`}
              />
              <span className="font-medium text-zinc-200">
                {status.isCheckmate
                  ? `Échec et Mat ! (${status.turn === "white" ? "Noirs" : "Blancs"} gagnent)`
                  : status.isStalemate
                    ? "Pat — Partie nulle"
                    : `Trait aux ${status.turn === "white" ? "Blancs" : "Noirs"}${
                        status.isCheck ? " (Échec !)" : ""
                      }`}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {(["emerald", "classic_wood", "slate", "obsidian"] as BoardTheme[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBoardTheme(t)}
                  className={`px-2 py-1 rounded border text-[11px] capitalize ${
                    boardTheme === t
                      ? "bg-zinc-800 border-amber-500/60 text-amber-300"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {t.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          <Board2D
            fen={currentNode.fen}
            turnColor={status.turn}
            orientation={orientation}
            dests={dests}
            lastMove={lastMove}
            isCheck={status.isCheck}
            theme={boardTheme}
            onMove={handleBoardMove}
          />

          {/* Board Controls */}
          <div className="w-full max-w-[540px] flex items-center justify-between gap-2 bg-zinc-900/80 border border-zinc-800 rounded-xl p-2">
            <div className="flex items-center gap-1">
              <IconBtn
                title="Début de la partie"
                onClick={() => {
                  treeRef.current.goToStart();
                  bumpTree();
                }}
              >
                <ChevronsLeft className="w-4 h-4" />
              </IconBtn>
              <IconBtn
                title="Coup précédent (←)"
                onClick={() => {
                  treeRef.current.goBack();
                  bumpTree();
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </IconBtn>
              <IconBtn
                title="Coup suivant (→)"
                onClick={() => {
                  treeRef.current.goForward();
                  bumpTree();
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </IconBtn>
              <IconBtn
                title="Fin de la ligne principale"
                onClick={() => {
                  treeRef.current.goToEnd();
                  bumpTree();
                }}
              >
                <ChevronsRight className="w-4 h-4" />
              </IconBtn>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOrientation((o) => (o === "white" ? "black" : "white"))}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium"
              >
                <FlipVertical2 className="w-3.5 h-3.5" /> Retourner
              </button>
              <button
                type="button"
                onClick={handleResetBoard}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser
              </button>
            </div>
          </div>
        </main>

        {/* Right Context Inspector */}
        <aside className="lg:w-[410px] border-t lg:border-t-0 lg:border-l border-zinc-800/80 bg-zinc-900/40 p-4 flex flex-col gap-4 overflow-y-auto">
          {activeTab === "lab" && (
            <>
              <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-zinc-100">
                    Arbre de Coups & Variantes
                  </h2>
                  <span className="text-[11px] text-zinc-400">
                    Clique un coup passé et joue une autre idée !
                  </span>
                </div>
                <div className="min-h-[96px] max-h-48 overflow-y-auto rounded-lg bg-zinc-950/80 border border-zinc-800/80 p-2.5 leading-relaxed">
                  {treeRef.current.root.children.length === 0 ? (
                    <p className="text-xs text-zinc-500">
                      Joue un coup sur l'échiquier (ou fais un clic-droit glissé pour tracer des
                      flèches tactiques).
                    </p>
                  ) : (
                    renderSequenceFromParent(treeRef.current.root.id)
                  )}
                </div>

                <div className="space-y-1.5 pt-1">
                  <label className="text-[11px] text-zinc-400 font-medium">
                    Importer une suite PGN (ex: partie Chess.com)
                  </label>
                  <textarea
                    rows={2}
                    value={pgnInput}
                    onChange={(e) => setPgnInput(e.target.value)}
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-amber-500"
                  />
                  <div className="flex justify-between items-center gap-2">
                    <button
                      type="button"
                      onClick={handleLoadPgn}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition"
                    >
                      Charger sur le plateau
                    </button>
                    <span className="text-[11px] text-zinc-500 truncate font-mono">
                      PGN: {treeRef.current.toPgn().slice(0, 34)}...
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Coach Panel */}
              <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold flex items-center gap-1.5 text-amber-400">
                    <Sparkles className="w-4 h-4" /> Coach IA GambitLab
                  </h2>
                  <span className="text-[11px] text-zinc-400">{aiMode}</span>
                </div>

                <input
                  type="text"
                  value={coachQuestion}
                  onChange={(e) => setCoachQuestion(e.target.value)}
                  placeholder="Pose une question sur la position..."
                  className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                />

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={coachLoading}
                    onClick={() => void handleAskCoach()}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-semibold text-xs"
                  >
                    {coachLoading ? "Analyse en cours..." : "Analyser la position"}
                  </button>
                  <button
                    type="button"
                    disabled={coachLoading}
                    onClick={() => void handleAskCoach(1)}
                    className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs"
                  >
                    Indice 1
                  </button>
                  <button
                    type="button"
                    disabled={coachLoading}
                    onClick={() => void handleAskCoach(2)}
                    className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs"
                  >
                    Indice 2
                  </button>
                </div>

                {coachReply && (
                  <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-2.5 text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap">
                    {coachReply}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === "bots" && (
            <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-4 space-y-4">
              <div>
                <h2 className="text-sm font-semibold text-zinc-100">
                  Configurateur de Bot (Elo × Playstyle)
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Combine librement la force exacte et le tempérament tactique/positionnel (moteurs
                  sidecars connectés en Phase 2).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBotEngine("maia2")}
                  className={`p-2.5 rounded-lg border text-left text-xs ${
                    botEngine === "maia2"
                      ? "bg-amber-500/10 border-amber-500 text-amber-200"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400"
                  }`}
                >
                  <div className="font-semibold">Maia 2 (Humain)</div>
                  <div className="text-[11px] opacity-80">Coups réalistes humains</div>
                </button>
                <button
                  type="button"
                  onClick={() => setBotEngine("stockfish17")}
                  className={`p-2.5 rounded-lg border text-left text-xs ${
                    botEngine === "stockfish17"
                      ? "bg-amber-500/10 border-amber-500 text-amber-200"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400"
                  }`}
                >
                  <div className="font-semibold">Stockfish 17</div>
                  <div className="text-[11px] opacity-80">Calcul UCI 400–3200</div>
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-300 font-medium">Force cible</span>
                  <span className="font-bold text-amber-400">
                    {botAdaptive ? `Adaptatif (~${botElo} Elo)` : `${botElo} Elo`}
                  </span>
                </div>
                <input
                  type="range"
                  min={400}
                  max={3200}
                  step={50}
                  value={botElo}
                  onChange={(e) => setBotElo(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
                <label className="flex items-center gap-2 text-xs text-zinc-300 pt-1">
                  <input
                    type="checkbox"
                    checked={botAdaptive}
                    onChange={(e) => setBotAdaptive(e.target.checked)}
                    className="accent-amber-500"
                  />
                  Ajuster automatiquement l'Elo à ma précision (ACPL)
                </label>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-zinc-300 font-medium">Style de jeu (Playstyle)</span>
                <div className="grid grid-cols-1 gap-1.5 max-h-56 overflow-y-auto pr-1">
                  {(Object.keys(BOT_PLAYSTYLE_CATALOG) as BotPlaystyle[]).map((styleId) => {
                    const item = BOT_PLAYSTYLE_CATALOG[styleId];
                    const active = botPlaystyle === styleId;
                    return (
                      <button
                        key={styleId}
                        type="button"
                        onClick={() => setBotPlaystyle(styleId)}
                        className={`p-2.5 rounded-lg border text-left transition ${
                          active
                            ? "bg-amber-500/15 border-amber-500 text-zinc-100"
                            : "bg-zinc-950/70 border-zinc-800 text-zinc-300 hover:border-zinc-700"
                        }`}
                      >
                        <div className="text-xs font-semibold">{item.label}</div>
                        <div className="text-[11px] text-zinc-400">{item.tagline}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-3 space-y-1.5 text-[11px]">
                <div className="font-semibold text-zinc-300">
                  Profil Heuristique : {selectedPlaystyleMeta.label} (Contempt{" "}
                  {selectedPlaystyleMeta.contempt})
                </div>
                <WeightBar label="Attaque Roi" value={selectedPlaystyleMeta.weights.kingAttack} />
                <WeightBar label="Solidité" value={selectedPlaystyleMeta.weights.solidity} />
                <WeightBar
                  label="Tension Tactique"
                  value={selectedPlaystyleMeta.weights.tacticalTension}
                />
                <WeightBar
                  label="Simplification"
                  value={selectedPlaystyleMeta.weights.simplification}
                />
              </div>
            </div>
          )}

          {activeTab === "multiplayer" && (
            <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-4 space-y-4">
              <div>
                <h2 className="text-sm font-semibold text-zinc-100">
                  Salles Multijoueur Temps Réel (:4100)
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Crée une salle et ouvre un second onglet avec le code pour tester la synchro
                  WebSocket serveur dès maintenant.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-zinc-400">Ton pseudo</label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs"
                />
              </div>

              <button
                type="button"
                onClick={() => void handleCreateRoom()}
                className="w-full py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs"
              >
                Créer une nouvelle salle privée
              </button>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={roomCodeInput}
                  onChange={(e) => setRoomCodeInput(e.target.value)}
                  placeholder="Code ex: GL-4821"
                  className="flex-1 rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs uppercase"
                />
                <button
                  type="button"
                  onClick={() => void handleJoinRoom()}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium"
                >
                  Rejoindre
                </button>
              </div>

              {wsError && (
                <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-800 text-xs text-red-200">
                  {wsError}
                </div>
              )}

              {liveRoom && (
                <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/60 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Code de salle :</span>
                    <span className="font-mono font-bold text-amber-400">{liveRoom.roomCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Blancs :</span>
                    <span>{liveRoom.players.white ?? "En attente..."}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Noirs :</span>
                    <span>{liveRoom.players.black ?? "En attente d'un ami..."}</span>
                  </div>
                  <div className="text-[11px] text-emerald-300 pt-1">
                    Coups synchronisés : {liveRoom.movesUci.length}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-4 space-y-4 text-xs">
              <h2 className="text-sm font-semibold text-zinc-100">
                Paramètres Serveur & Connexion IA
              </h2>

              <div className="space-y-1">
                <label className="text-zinc-400">URL Serveur GambitLab (ASUS)</label>
                <input
                  type="text"
                  value={serverUrl}
                  onChange={(e) => setServerUrl(e.target.value)}
                  className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400">Mode du Coach IA</label>
                <select
                  value={aiMode}
                  onChange={(e) => setAiMode(e.target.value as AIProviderMode)}
                  className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-2"
                >
                  <option value="server_asus">
                    1. Serveur GambitLab ASUS (Ollama Qwen2.5:7b RTX 2070)
                  </option>
                  <option value="local_ollama">2. Ollama Local sur ce PC (localhost:11434)</option>
                  <option value="byok_cloud">
                    3. Clé API Personnelle (OpenAI / Groq / OpenRouter / OmniRoute)
                  </option>
                  <option value="disabled">4. Pur Moteur (Désactiver les LLMs)</option>
                </select>
              </div>

              {aiMode === "local_ollama" && (
                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    value={localOllamaUrl}
                    onChange={(e) => setLocalOllamaUrl(e.target.value)}
                    placeholder="http://127.0.0.1:11434"
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 font-mono"
                  />
                  <input
                    type="text"
                    value={localModel}
                    onChange={(e) => setLocalModel(e.target.value)}
                    placeholder="qwen2.5:7b"
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 font-mono"
                  />
                </div>
              )}

              {aiMode === "byok_cloud" && (
                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    value={byokBaseUrl}
                    onChange={(e) => setByokBaseUrl(e.target.value)}
                    placeholder="https://api.openai.com/v1"
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 font-mono"
                  />
                  <input
                    type="text"
                    value={byokModel}
                    onChange={(e) => setByokModel(e.target.value)}
                    placeholder="gpt-4o-mini"
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 font-mono"
                  />
                  <input
                    type="password"
                    value={byokApiKey}
                    onChange={(e) => setByokApiKey(e.target.value)}
                    placeholder="sk-..."
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 font-mono"
                  />
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function NavButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: JSX.Element;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition ${
        active
          ? "bg-amber-500/15 text-amber-300 border border-amber-500/40"
          : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 border border-transparent"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function IconBtn({
  children,
  onClick,
  title,
}: {
  children: JSX.Element;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
    >
      {children}
    </button>
  );
}

function WeightBar({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, Math.round((value / 2.0) * 100));
  return (
    <div className="space-y-0.5">
      <div className="flex justify-between text-zinc-400">
        <span>{label}</span>
        <span>{value.toFixed(1)}x</span>
      </div>
      <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
        <div className="h-full bg-amber-500 rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
