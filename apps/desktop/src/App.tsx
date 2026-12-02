import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Copy,
  Cpu,
  Download,
  Eye,
  Flag,
  FlaskConical,
  FlipVertical2,
  Lightbulb,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
  Swords,
  Undo2,
  Users,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
} from "lucide-react";
import {
  detectOpening,
  GameTree,
  getMaterialSummary,
  INITIAL_FEN,
} from "@gambitlab/chess-core";
import { askCoach } from "@gambitlab/ai-coach";
import {
  BOT_PLAYSTYLE_CATALOG,
  type AIProviderMode,
  type BotPlaystyle,
  type EngineAnalyzeResponse,
  type RoomStatePayload,
  type ServerHealthStatus,
  type ServerWsEvent,
} from "@gambitlab/protocol";
import { Board2D, type BoardArrowShape, type BoardTheme } from "./components/Board2D";
import { EvalBar } from "./components/EvalBar";
import { PlayerBar } from "./components/PlayerBar";
import { soundEngine } from "./audio/sounds";
import { detectRuntime, resolveDefaultServerUrl, resolveWsUrl } from "./bridge/platform";
import {
  fetchBotMove,
  fetchEngineAnalysis,
  fetchRecentChessComGames,
  type ChessComImportedGame,
} from "./bridge/engine";
import {
  getTabSessionId,
  loadSavedGames,
  saveGameRecord,
  type SavedGameRecord,
} from "./bridge/storage";

type ScreenMode = "home" | "bot_match" | "multiplayer_match" | "analysis" | "settings";

interface TimeControlPreset {
  label: string;
  initialSeconds: number;
  incrementSeconds: number;
}

const TIME_PRESETS: TimeControlPreset[] = [
  { label: "Sans pendule", initialSeconds: 0, incrementSeconds: 0 },
  { label: "Bullet 1+0", initialSeconds: 60, incrementSeconds: 0 },
  { label: "Blitz 3+2", initialSeconds: 180, incrementSeconds: 2 },
  { label: "Blitz 5+0", initialSeconds: 300, incrementSeconds: 0 },
  { label: "Rapide 10+0", initialSeconds: 600, incrementSeconds: 0 },
];

export function App() {
  const runtime = useMemo(() => detectRuntime(), []);
  const sessionId = useMemo(() => getTabSessionId(), []);

  const [screen, setScreen] = useState<ScreenMode>("home");
  const [muted, setMuted] = useState(false);
  const [boardTheme, setBoardTheme] = useState<BoardTheme>("emerald");
  const [orientation, setOrientation] = useState<"white" | "black">("white");

  // Server & AI Coach settings
  const [serverUrl, setServerUrl] = useState<string>(() => resolveDefaultServerUrl());
  const [aiMode, setAiMode] = useState<AIProviderMode>("server_asus");
  const [localOllamaUrl, setLocalOllamaUrl] = useState("http://127.0.0.1:11434");
  const [localModel, setLocalModel] = useState("qwen2.5:7b");
  const [byokBaseUrl, setByokBaseUrl] = useState("https://api.openai.com/v1");
  const [byokModel, setByokModel] = useState("gpt-4o-mini");
  const [byokApiKey, setByokApiKey] = useState("");
  const [health, setHealth] = useState<ServerHealthStatus | null>(null);

  // Saved games history
  const [savedGames, setSavedGames] = useState<SavedGameRecord[]>(() => loadSavedGames());

  // Shared GameTree for Bot Match & Analysis Studio
  const treeRef = useRef<GameTree>(new GameTree());
  const [treeVersion, setTreeVersion] = useState(0);
  const bumpTree = useCallback(() => setTreeVersion((v) => v + 1), []);

  // Bot Match setup & state
  const [playerName, setPlayerName] = useState("Adrien");
  const [humanColor, setHumanColor] = useState<"white" | "black">("white");
  const [botEngine, setBotEngine] = useState<"maia2" | "stockfish17">("maia2");
  const [botElo, setBotElo] = useState<number>(1400);
  const [botAdaptive, setBotAdaptive] = useState<boolean>(false);
  const [botPlaystyle, setBotPlaystyle] = useState<BotPlaystyle>("aggressive");
  const [selectedTimeIdx, setSelectedTimeIdx] = useState<number>(4); // 10+0 default
  const [botThinking, setBotThinking] = useState(false);
  const [botBubble, setBotBubble] = useState<string | null>(null);
  const [botMatchFinishedReason, setBotMatchFinishedReason] = useState<string | null>(null);
  const [showEvalInMatch, setShowEvalInMatch] = useState(true);

  // Local clocks for Bot Match
  const [botClockWhiteMs, setBotClockWhiteMs] = useState<number | null>(null);
  const [botClockBlackMs, setBotClockBlackMs] = useState<number | null>(null);

  // Stockfish Live Analysis, Arrows & Hints
  const [analysis, setAnalysis] = useState<EngineAnalyzeResponse | null>(null);
  const [showEngineArrows, setShowEngineArrows] = useState(true);
  const [visualHintStage, setVisualHintStage] = useState<0 | 1 | 2>(0);
  const [hintBanner, setHintBanner] = useState<string | null>(null);

  // Coach LLM state
  const [coachQuestion, setCoachQuestion] = useState("");
  const [coachReply, setCoachReply] = useState<string | null>(null);
  const [coachLoading, setCoachLoading] = useState(false);

  // PGN & Chess.com quick import in Analysis Studio
  const [pgnInput, setPgnInput] = useState("");
  const [chessComUser, setChessComUser] = useState("");
  const [importedGames, setImportedGames] = useState<ChessComImportedGame[]>([]);
  const [importingChessCom, setImportingChessCom] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  // Multiplayer WebSocket state
  const wsRef = useRef<WebSocket | null>(null);
  const [mpTimeIdx, setMpTimeIdx] = useState<number>(2); // Blitz 3+2 default
  const [roomCodeInput, setRoomCodeInput] = useState("");
  const [liveRoom, setLiveRoom] = useState<RoomStatePayload | null>(null);
  const [wsError, setWsError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [displayMpClocks, setDisplayMpClocks] = useState<{ whiteMs: number; blackMs: number }>({
    whiteMs: 180_000,
    blackMs: 180_000,
  });

  // Sound helper based on move metadata
  const triggerMoveAudio = useCallback((isCheckmate: boolean, isCheck: boolean, isCapture?: boolean, isCastle?: boolean) => {
    if (isCheckmate) {
      soundEngine.playGameEnd(true);
    } else if (isCheck) {
      soundEngine.playCheck();
    } else if (isCastle) {
      soundEngine.playCastle();
    } else if (isCapture) {
      soundEngine.playCapture();
    } else {
      soundEngine.playMove();
    }
  }, []);

  const toggleMute = () => {
    const next = !muted;
    soundEngine.muted = next;
    setMuted(next);
  };

  // Poll server health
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
    const id = setInterval(() => void poll(), 7000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [serverUrl]);

  // Multiplayer WebSocket connector
  const ensureWsConnected = useCallback((): Promise<WebSocket> => {
    return new Promise((resolve, reject) => {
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
            setLiveRoom((prev) => {
              if (prev && evt.movesUci.length > prev.movesUci.length) {
                const lastSan = evt.movesSan[evt.movesSan.length - 1] ?? "";
                triggerMoveAudio(
                  evt.reason === "checkmate",
                  lastSan.includes("+"),
                  lastSan.includes("x"),
                  lastSan.startsWith("O-O"),
                );
              }
              return evt;
            });
            setDisplayMpClocks({
              whiteMs: evt.clocks.whiteMs,
              blackMs: evt.clocks.blackMs,
            });
            if (evt.yourColor === "black") {
              setOrientation("black");
            } else if (evt.yourColor === "white") {
              setOrientation("white");
            }
            setWsError(null);
          } else if (evt.type === "error") {
            setWsError(evt.message);
          }
        } catch {
          // ignore
        }
      };
      ws.onopen = () => resolve(ws);
      ws.onerror = () => reject(new Error("Connexion WebSocket au serveur impossible."));
    });
  }, [serverUrl, triggerMoveAudio]);

  // Auto-join Multiplayer room if URL contains ?room=GL-XXXX
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get("room");
    if (roomParam) {
      const code = roomParam.trim().toUpperCase();
      setRoomCodeInput(code);
      setScreen("multiplayer_match");
      void ensureWsConnected()
        .then((ws) => {
          ws.send(
            JSON.stringify({
              type: "join_room",
              sessionId,
              roomCode: code,
              playerName: playerName.trim() || "Invité",
            }),
          );
        })
        .catch((err) => setWsError(err instanceof Error ? err.message : "Erreur connexion"));
    }
    // Run once on initial load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Smooth 100ms client clock interpolation for Multiplayer
  useEffect(() => {
    if (screen !== "multiplayer_match" || !liveRoom) return;
    setDisplayMpClocks({
      whiteMs: liveRoom.clocks.whiteMs,
      blackMs: liveRoom.clocks.blackMs,
    });
    if (liveRoom.status !== "active" || !liveRoom.clocks.activeColor) return;

    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const dt = now - last;
      last = now;
      setDisplayMpClocks((prev) =>
        liveRoom.clocks.activeColor === "white"
          ? { ...prev, whiteMs: Math.max(0, prev.whiteMs - dt) }
          : { ...prev, blackMs: Math.max(0, prev.blackMs - dt) },
      );
    }, 100);
    return () => clearInterval(timer);
  }, [screen, liveRoom]);

  // Local countdown clocks for Bot Match
  useEffect(() => {
    if (screen !== "bot_match" || botMatchFinishedReason) return;
    if (botClockWhiteMs === null || botClockBlackMs === null) return;
    const pathLen = treeRef.current.getPathToCurrent().length;
    if (pathLen === 0) return;

    const turn = treeRef.current.getStatus().turn;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const dt = now - last;
      last = now;
      if (turn === "white") {
        setBotClockWhiteMs((prev) => {
          if (prev === null) return null;
          const next = Math.max(0, prev - dt);
          if (next === 0) {
            setBotMatchFinishedReason("Temps écoulé — Victoire des Noirs !");
            soundEngine.playGameEnd(humanColor === "black");
          }
          return next;
        });
      } else {
        setBotClockBlackMs((prev) => {
          if (prev === null) return null;
          const next = Math.max(0, prev - dt);
          if (next === 0) {
            setBotMatchFinishedReason("Temps écoulé — Victoire des Blancs !");
            soundEngine.playGameEnd(humanColor === "white");
          }
          return next;
        });
      }
    }, 100);
    return () => clearInterval(timer);
  }, [screen, treeVersion, botMatchFinishedReason, botClockWhiteMs, botClockBlackMs, humanColor]);

  // Active board tree & position
  const activeTree = useMemo(() => {
    if (screen === "multiplayer_match" && liveRoom) {
      const mpTree = new GameTree();
      for (const uci of liveRoom.movesUci) {
        mpTree.playUci(uci);
      }
      return mpTree;
    }
    return treeRef.current;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, liveRoom, treeVersion]);

  const currentNode = activeTree.current;
  const status = activeTree.getStatus();
  const dests = activeTree.getLegalDests();
  const material = useMemo(() => getMaterialSummary(currentNode.fen), [currentNode.fen]);
  const movesSanList = useMemo(
    () =>
      activeTree
        .getPathToCurrent()
        .map((n) => n.san)
        .filter((s): s is string => Boolean(s)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeTree, currentNode.id],
  );
  const currentOpening = useMemo(() => detectOpening(movesSanList), [movesSanList]);

  // Live Stockfish Evaluation whenever board position changes (in Analysis or Bot Match)
  useEffect(() => {
    if (screen !== "analysis" && screen !== "bot_match") return;
    setVisualHintStage(0);
    setHintBanner(null);

    const controller = new AbortController();
    const depth = screen === "analysis" ? 14 : 11;
    void fetchEngineAnalysis(serverUrl, currentNode.fen, movesSanList, depth, 3, controller.signal)
      .then((res) => setAnalysis(res))
      .catch(() => {
        // ignore aborted or offline
      });
    return () => controller.abort();
  }, [screen, serverUrl, currentNode.fen, movesSanList]);

  // Trigger Bot reply automatically when it's Bot's turn in Bot Match
  useEffect(() => {
    if (screen !== "bot_match" || botMatchFinishedReason) return;
    const st = treeRef.current.getStatus();
    if (st.isGameOver) return;
    const botColor = humanColor === "white" ? "black" : "white";
    if (st.turn !== botColor) return;

    let cancelled = false;
    setBotThinking(true);
    const timer = setTimeout(async () => {
      try {
        const currentSanHistory = treeRef.current
          .getPathToCurrent()
          .map((n) => n.san)
          .filter((s): s is string => Boolean(s));

        const res = await fetchBotMove(serverUrl, treeRef.current.current.fen, currentSanHistory, {
          engine: botEngine,
          elo: botElo,
          adaptive: botAdaptive,
          playstyle: botPlaystyle,
        });
        if (cancelled || !res.uci) return;

        const node = treeRef.current.playUci(res.uci);
        if (node) {
          const after = treeRef.current.getStatus();
          triggerMoveAudio(after.isCheckmate, after.isCheck, node.isCapture, node.isCastle);
          setBotBubble(res.flavorLine);

          const preset = TIME_PRESETS[selectedTimeIdx]!;
          if (preset.initialSeconds > 0 && preset.incrementSeconds > 0) {
            if (botColor === "white") {
              setBotClockWhiteMs((m) => (m !== null ? m + preset.incrementSeconds * 1000 : null));
            } else {
              setBotClockBlackMs((m) => (m !== null ? m + preset.incrementSeconds * 1000 : null));
            }
          }

          if (after.isGameOver) {
            finalizeBotGame(after);
          }
          bumpTree();
        }
      } catch {
        setBotBubble("Moteur Stockfish momentanément indisponible.");
      } finally {
        if (!cancelled) setBotThinking(false);
      }
    }, 320);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    screen,
    treeVersion,
    humanColor,
    botEngine,
    botElo,
    botAdaptive,
    botPlaystyle,
    botMatchFinishedReason,
  ]);

  const finalizeBotGame = (st: ReturnType<GameTree["getStatus"]>) => {
    const botMeta = BOT_PLAYSTYLE_CATALOG[botPlaystyle];
    const botTitle = `Bot ${botMeta.label} (${botElo})`;
    let resultLabel = "1/2 - 1/2 (Nulle)";
    if (st.isCheckmate) {
      const winnerColor = st.turn === "white" ? "black" : "white";
      resultLabel =
        winnerColor === "white" ? "1-0 (Échec et Mat)" : "0-1 (Échec et Mat)";
    } else if (st.isStalemate) {
      resultLabel = "1/2-1/2 (Pat)";
    }
    setBotMatchFinishedReason(resultLabel);

    const saved = saveGameRecord({
      id: `game_${Date.now()}`,
      playedAt: new Date().toLocaleString("fr-FR"),
      mode: "bot",
      whiteName: humanColor === "white" ? playerName : botTitle,
      blackName: humanColor === "black" ? playerName : botTitle,
      resultLabel,
      openingName: currentOpening?.name,
      pgn: treeRef.current.toPgn(),
    });
    setSavedGames(saved);
  };

  // Keyboard navigation in Analysis Studio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        screen !== "analysis"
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
  }, [screen, bumpTree]);

  // Compute Stockfish visual shapes (Top 3 MultiPV arrows in Analysis OR Hint Stage 1/2 in Match)
  const autoShapes = useMemo((): BoardArrowShape[] => {
    if (!analysis || analysis.fen !== currentNode.fen || analysis.lines.length === 0) {
      return [];
    }

    if (screen === "analysis" && showEngineArrows) {
      const brushes: Array<BoardArrowShape["brush"]> = ["paleGreen", "paleBlue", "yellow"];
      return analysis.lines.slice(0, 3).map((line, idx) => ({
        orig: line.bestUci.slice(0, 2),
        dest: line.bestUci.slice(2, 4),
        brush: brushes[idx] ?? "yellow",
      }));
    }

    if (visualHintStage === 1) {
      const best = analysis.lines[0]!;
      return [{ orig: best.bestUci.slice(0, 2), brush: "yellow" }];
    }

    if (visualHintStage === 2) {
      const best = analysis.lines[0]!;
      return [
        { orig: best.bestUci.slice(0, 2), brush: "yellow" },
        { orig: best.bestUci.slice(0, 2), dest: best.bestUci.slice(2, 4), brush: "paleGreen" },
      ];
    }

    return [];
  }, [analysis, currentNode.fen, screen, showEngineArrows, visualHintStage]);

  const lastMove = useMemo((): [string, string] | undefined => {
    if (!currentNode.uci || currentNode.uci.length < 4) return undefined;
    return [currentNode.uci.slice(0, 2), currentNode.uci.slice(2, 4)];
  }, [currentNode.uci]);

  // Start a fresh Bot Match
  const startBotMatch = (chosenSide: "white" | "black" | "random", startFen = INITIAL_FEN) => {
    const side =
      chosenSide === "random" ? (Math.random() < 0.5 ? "white" : "black") : chosenSide;
    treeRef.current = new GameTree(startFen);
    setHumanColor(side);
    setOrientation(side);
    setBotMatchFinishedReason(null);
    setBotBubble(`Prêt ! Style ${BOT_PLAYSTYLE_CATALOG[botPlaystyle].label} (${botElo} Elo).`);
    setCoachReply(null);

    const preset = TIME_PRESETS[selectedTimeIdx]!;
    if (preset.initialSeconds > 0) {
      setBotClockWhiteMs(preset.initialSeconds * 1000);
      setBotClockBlackMs(preset.initialSeconds * 1000);
    } else {
      setBotClockWhiteMs(null);
      setBotClockBlackMs(null);
    }

    setScreen("bot_match");
    bumpTree();
  };

  // Board move handler across modes
  const handleBoardMove = useCallback(
    (uci: string) => {
      if (screen === "multiplayer_match" && liveRoom) {
        wsRef.current?.send(
          JSON.stringify({
            type: "make_move",
            sessionId,
            roomCode: liveRoom.roomCode,
            uci,
          }),
        );
        return;
      }

      if (screen === "bot_match" && botMatchFinishedReason) return;

      const node = treeRef.current.playUci(uci);
      if (!node) return;
      const after = treeRef.current.getStatus();
      triggerMoveAudio(after.isCheckmate, after.isCheck, node.isCapture, node.isCastle);

      if (screen === "bot_match") {
        const preset = TIME_PRESETS[selectedTimeIdx]!;
        if (preset.initialSeconds > 0 && preset.incrementSeconds > 0) {
          if (humanColor === "white") {
            setBotClockWhiteMs((m) => (m !== null ? m + preset.incrementSeconds * 1000 : null));
          } else {
            setBotClockBlackMs((m) => (m !== null ? m + preset.incrementSeconds * 1000 : null));
          }
        }
        if (after.isGameOver) {
          finalizeBotGame(after);
        }
      }
      bumpTree();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [screen, liveRoom, sessionId, botMatchFinishedReason, selectedTimeIdx, humanColor, bumpTree],
  );

  // Instant Stockfish-powered visual hints (0 LLM wait!)
  const handleStockfishHint = async (stage: 1 | 2) => {
    let currentAnalysis = analysis;
    if (!currentAnalysis || currentAnalysis.fen !== currentNode.fen) {
      try {
        currentAnalysis = await fetchEngineAnalysis(
          serverUrl,
          currentNode.fen,
          movesSanList,
          13,
          3,
        );
        setAnalysis(currentAnalysis);
      } catch {
        setHintBanner("Stockfish serveur injoignable.");
        return;
      }
    }
    const top = currentAnalysis.lines[0];
    if (!top) return;

    setVisualHintStage(stage);
    if (stage === 1) {
      const sq = top.bestUci.slice(0, 2).toUpperCase();
      setHintBanner(
        `💡 Indice Stockfish 1 : Regarde ta pièce sur la case ${sq} (éval potentielle ${
          top.evalCpWhite >= 0 ? "+" : ""
        }${(top.evalCpWhite / 100).toFixed(2)}).`,
      );
    } else {
      setHintBanner(
        `🎯 Indice Stockfish 2 : Meilleur coup ${top.bestSan} — Suite : ${top.pvSan.join(" ")}`,
      );
    }
  };

  // Optional LLM natural-language explanation enriched with Stockfish's exact calculation
  const handleAskCoachLlm = async () => {
    setCoachLoading(true);
    try {
      const top = analysis?.fen === currentNode.fen ? analysis.lines[0] : undefined;
      const response = await askCoach(
        {
          fen: currentNode.fen,
          openingName: currentOpening ? `${currentOpening.eco} ${currentOpening.name}` : undefined,
          lastMoveSan: currentNode.san ?? undefined,
          bestMoveSan: top?.bestSan,
          pvSan: top?.pvSan,
          evalCp: top?.evalCpWhite,
          question:
            coachQuestion.trim() ||
            "Explique concrètement pourquoi le coup recommandé par Stockfish est le meilleur plan ici.",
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
      setCoachReply(response.explanation);
    } catch (err) {
      setCoachReply(
        err instanceof Error ? `Erreur Coach : ${err.message}` : "Erreur Coach IA.",
      );
    } finally {
      setCoachLoading(false);
    }
  };

  // Multiplayer Room Actions
  const handleCreateMpRoom = async () => {
    setWsError(null);
    setScreen("multiplayer_match");
    try {
      const preset = TIME_PRESETS[mpTimeIdx]!;
      const ws = await ensureWsConnected();
      ws.send(
        JSON.stringify({
          type: "create_room",
          sessionId,
          playerName: playerName.trim() || "Joueur 1",
          initialSeconds: preset.initialSeconds > 0 ? preset.initialSeconds : 600,
          incrementSeconds: preset.incrementSeconds,
          preferredColor: "random",
        }),
      );
    } catch (err) {
      setWsError(err instanceof Error ? err.message : "Erreur WebSocket");
    }
  };

  const handleJoinMpRoom = async (explicitCode?: string) => {
    const code = (explicitCode ?? roomCodeInput).trim().toUpperCase();
    if (!code) return;
    setWsError(null);
    setScreen("multiplayer_match");
    try {
      const ws = await ensureWsConnected();
      ws.send(
        JSON.stringify({
          type: "join_room",
          sessionId,
          roomCode: code,
          playerName: playerName.trim() || "Joueur 2",
        }),
      );
    } catch (err) {
      setWsError(err instanceof Error ? err.message : "Erreur WebSocket");
    }
  };

  const copyInviteUrl = () => {
    if (!liveRoom || typeof window === "undefined") return;
    const url = `${window.location.origin}${window.location.pathname}?room=${liveRoom.roomCode}`;
    void navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Chess.com import handler
  const handleImportChessCom = async () => {
    setImportingChessCom(true);
    setImportError(null);
    try {
      const games = await fetchRecentChessComGames(chessComUser, 8);
      setImportedGames(games);
      if (games.length === 0) {
        setImportError("Aucune partie trouvée sur ce profil Chess.com.");
      }
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "Erreur import Chess.com");
    } finally {
      setImportingChessCom(false);
    }
  };

  const openPgnInAnalysis = (pgn: string) => {
    const fresh = new GameTree();
    fresh.loadPgnMoves(pgn);
    treeRef.current = fresh;
    setOrientation("white");
    setCoachReply(null);
    setScreen("analysis");
    bumpTree();
  };

  // Render recursive variation tree in Analysis Studio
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
              ? "bg-amber-500 text-zinc-950 font-bold"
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

  // Determine movable color for current screen
  const movableColor = useMemo((): "white" | "black" | "both" | "none" => {
    if (screen === "bot_match") {
      if (botMatchFinishedReason || status.isGameOver) return "none";
      return status.turn === humanColor ? humanColor : "none";
    }
    if (screen === "multiplayer_match") {
      if (!liveRoom || liveRoom.status !== "active") return "none";
      if (liveRoom.yourColor === "spectator") return "none";
      return status.turn === liveRoom.yourColor ? liveRoom.yourColor : "none";
    }
    return "both";
  }, [screen, botMatchFinishedReason, status, humanColor, liveRoom]);

  const botMeta = BOT_PLAYSTYLE_CATALOG[botPlaystyle];

  // PlayerBar info for Top (opponent) and Bottom (player)
  const topColor: "white" | "black" = orientation === "white" ? "black" : "white";
  const bottomColor: "white" | "black" = orientation;

  const getPlayerInfo = (side: "white" | "black") => {
    const captured = side === "white" ? material.capturedByWhite : material.capturedByBlack;
    const adv = side === "white" ? Math.max(0, material.netWhite) : Math.max(0, -material.netWhite);

    if (screen === "multiplayer_match" && liveRoom) {
      const name =
        (side === "white" ? liveRoom.players.white : liveRoom.players.black) ??
        "En attente d'un joueur...";
      const clockMs = side === "white" ? displayMpClocks.whiteMs : displayMpClocks.blackMs;
      return {
        name,
        subtitle: liveRoom.yourColor === side ? "Toi" : "Adversaire",
        avatarEmoji: side === "white" ? "♔" : "♚",
        captured,
        materialAdvantage: adv,
        clockMs,
        clockActive: liveRoom.status === "active" && liveRoom.clocks.activeColor === side,
        speechBubble: null,
      };
    }

    if (screen === "bot_match") {
      const isBot = side !== humanColor;
      const clockMs = side === "white" ? botClockWhiteMs : botClockBlackMs;
      return {
        name: isBot ? `Bot ${botMeta.label}` : playerName || "Toi",
        subtitle: isBot
          ? `${botEngine === "maia2" ? "Maia" : "Stockfish"} • ${botElo} Elo`
          : "Joueur",
        avatarEmoji: isBot ? botMeta.emoji : "👤",
        captured,
        materialAdvantage: adv,
        clockMs,
        clockActive: !botMatchFinishedReason && !status.isGameOver && status.turn === side,
        speechBubble: isBot ? (botThinking ? "Réflexion en cours..." : botBubble) : null,
      };
    }

    return {
      name: side === "white" ? "Blancs" : "Noirs",
      subtitle: "Analyse Libre",
      avatarEmoji: side === "white" ? "♔" : "♚",
      captured,
      materialAdvantage: adv,
      clockMs: null,
      clockActive: false,
      speechBubble: null,
    };
  };

  const topInfo = getPlayerInfo(topColor);
  const bottomInfo = getPlayerInfo(bottomColor);

  // Pair moves into rows (1. e4  e5) for sleek match move sheet
  const moveRows = useMemo(() => {
    const rows: Array<{ moveNo: number; white?: string; black?: string }> = [];
    for (let i = 0; i < movesSanList.length; i += 2) {
      rows.push({
        moveNo: Math.floor(i / 2) + 1,
        white: movesSanList[i],
        black: movesSanList[i + 1],
      });
    }
    return rows;
  }, [movesSanList]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0d10] text-zinc-100">
      {/* Studio Top Bar */}
      <header className="h-14 border-b border-white/10 bg-zinc-950/85 backdrop-blur-md px-4 lg:px-6 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          {screen !== "home" && (
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && window.location.search) {
                  window.history.replaceState({}, "", window.location.pathname);
                }
                setScreen("home");
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-200 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Accueil
            </button>
          )}

          <button
            type="button"
            onClick={() => setScreen("home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 font-black flex items-center justify-center shadow-lg shadow-amber-500/20 text-lg">
              ♞
            </div>
            <span className="font-extrabold tracking-tight text-base text-white">GambitLab</span>
          </button>

          <span className="hidden md:inline-flex text-[11px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
            {runtime === "tauri_desktop" ? "Desktop Natif" : "Live Studio v0.2"}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {health?.stockfishAvailable && (
            <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-300">
              ⚡ Stockfish NNUE Actif
            </span>
          )}

          {health && (
            <span
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
                health.ollamaAvailable
                  ? "bg-zinc-900 border-zinc-800 text-amber-300"
                  : "bg-zinc-900 border-zinc-800 text-zinc-500"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              {health.ollamaAvailable ? `RTX 2070 (${health.ollamaModel})` : "Ollama off"}
            </span>
          )}

          <span
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
              health
                ? "bg-emerald-950/50 border-emerald-800/60 text-emerald-300"
                : "bg-red-950/50 border-red-800/60 text-red-300"
            }`}
          >
            {health ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{health ? "En ligne" : "Hors-ligne"}</span>
          </span>

          <button
            type="button"
            onClick={toggleMute}
            title={muted ? "Réactiver les sons" : "Couper les sons"}
            className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300"
          >
            {muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setScreen("settings")}
            title="Paramètres & IA"
            className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* =====================================================================
          1. HOME LOBBY ("VRAI JEU" HUB)
         ===================================================================== */}
      {screen === "home" && (
        <div className="flex-1 max-w-6xl w-full mx-auto px-4 lg:px-8 py-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium">
                ♟️ Studio d'Échecs, Bots Adaptatifs & Laboratoire IA
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Bienvenue sur GambitLab, {playerName || "Joueur"}
              </h1>
              <p className="text-sm text-zinc-400 max-w-2xl">
                Affronte des bots calibrés par Elo et style de jeu, défie tes amis via un simple
                lien ou dissèque tes parties Chess.com avec Stockfish NNUE et ton Coach IA.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-zinc-900/90 border border-zinc-800 rounded-xl px-3 py-2">
              <span className="text-xs text-zinc-400">Pseudo :</span>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="bg-transparent text-sm font-semibold text-white focus:outline-none w-32"
              />
            </div>
          </div>

          {/* 3 Main Game Mode Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Card 1: Play vs Styled Bot */}
            <div className="rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-white/10 p-5 flex flex-col justify-between gap-5 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-bold text-base text-white">Affronter un Bot</h2>
                      <p className="text-xs text-zinc-400">Matrice Elo × Playstyle</p>
                    </div>
                  </div>
                  <span className="text-2xl">{botMeta.emoji}</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-400">Niveau du Bot</span>
                    <span className="font-bold text-amber-400">{botElo} Elo</span>
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={3000}
                    step={100}
                    value={botElo}
                    onChange={(e) => setBotElo(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400">Playstyle de l'adversaire</label>
                  <select
                    value={botPlaystyle}
                    onChange={(e) => setBotPlaystyle(e.target.value as BotPlaystyle)}
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    {(Object.keys(BOT_PLAYSTYLE_CATALOG) as BotPlaystyle[]).map((id) => {
                      const m = BOT_PLAYSTYLE_CATALOG[id];
                      return (
                        <option key={id} value={id}>
                          {m.emoji} {m.label}
                        </option>
                      );
                    })}
                  </select>
                  <p className="text-[11px] text-zinc-400 leading-snug">{botMeta.tagline}</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400">Cadence</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {TIME_PRESETS.slice(0, 3).map((tp, idx) => (
                      <button
                        key={tp.label}
                        type="button"
                        onClick={() => setSelectedTimeIdx(idx)}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border ${
                          selectedTimeIdx === idx
                            ? "bg-amber-500/20 border-amber-500 text-amber-300"
                            : "bg-zinc-950 border-zinc-800 text-zinc-400"
                        }`}
                      >
                        {tp.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => startBotMatch("white")}
                  className="py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-bold text-xs transition"
                >
                  ♔ Blancs
                </button>
                <button
                  type="button"
                  onClick={() => startBotMatch("random")}
                  className="py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs transition flex items-center justify-center gap-1"
                >
                  <Play className="w-3.5 h-3.5" /> Aléatoire
                </button>
                <button
                  type="button"
                  onClick={() => startBotMatch("black")}
                  className="py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs border border-zinc-700 transition"
                >
                  ♚ Noirs
                </button>
              </div>
            </div>

            {/* Card 2: Online Multiplayer */}
            <div className="rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-white/10 p-5 flex flex-col justify-between gap-5 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-base text-white">Défier un Ami en Ligne</h2>
                    <p className="text-xs text-zinc-400">Lien d'invitation 1-clic & Pendules</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400">Cadence de la salle</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {TIME_PRESETS.slice(1).map((tp, idx) => {
                      const realIdx = idx + 1;
                      return (
                        <button
                          key={tp.label}
                          type="button"
                          onClick={() => setMpTimeIdx(realIdx)}
                          className={`py-2 px-2.5 rounded-lg text-xs font-medium border ${
                            mpTimeIdx === realIdx
                              ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                              : "bg-zinc-950 border-zinc-800 text-zinc-400"
                          }`}
                        >
                          {tp.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCreateMpRoom()}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition flex items-center justify-center gap-1.5"
                >
                  <Swords className="w-4 h-4" /> Créer une salle & Copier le lien
                </button>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/5">
                <label className="text-xs text-zinc-400">Ou rejoindre avec un code :</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={roomCodeInput}
                    onChange={(e) => setRoomCodeInput(e.target.value)}
                    placeholder="Ex: GL-4821"
                    className="flex-1 rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs uppercase font-mono focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => void handleJoinMpRoom()}
                    className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold"
                  >
                    Rejoindre
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3: Analysis Lab & Chess.com Import */}
            <div className="rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-white/10 p-5 flex flex-col justify-between gap-5 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/40 flex items-center justify-center text-sky-400">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-base text-white">Laboratoire & Analyse</h2>
                    <p className="text-xs text-zinc-400">
                      Stockfish MultiPV, Variantes & Import Chess.com
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <span className="text-sky-400">✓</span> Barre d'évaluation + Top 3 flèches
                    Stockfish en direct
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-400">✓</span> Modifie n'importe quel coup passé
                    (Arbre de Variantes)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-400">✓</span> Import 1-clic de tes parties Chess.com
                    par pseudo
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-400">✓</span> Explications pédagogiques Coach IA +
                    Reprise vs Bot
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCoachReply(null);
                  setScreen("analysis");
                }}
                className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-zinc-950 font-bold text-xs transition"
              >
                Ouvrir le Studio d'Analyse
              </button>
            </div>
          </div>

          {/* Saved Recent Games */}
          <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">
                Historique Local des Parties ({savedGames.length})
              </h3>
              <span className="text-xs text-zinc-400">
                Clique sur une partie pour l'ouvrir dans le Laboratoire & tester d'autres coups
              </span>
            </div>

            {savedGames.length === 0 ? (
              <p className="text-xs text-zinc-500 py-4 text-center">
                Tes parties jouées contre les Bots, en Multijoueur ou importées apparaîtront
                automatiquement ici.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {savedGames.slice(0, 6).map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/90 border border-zinc-800/80 hover:border-amber-500/40 transition"
                  >
                    <div className="min-w-0 pr-3">
                      <div className="text-xs font-semibold text-zinc-100 truncate">
                        ♔ {g.whiteName} <span className="text-zinc-500">vs</span> ♚ {g.blackName}
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        {g.resultLabel} {g.openingName ? `• ${g.openingName}` : ""} • {g.playedAt}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openPgnInAnalysis(g.pgn)}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 hover:text-zinc-950 text-amber-300 text-xs font-semibold shrink-0 transition"
                    >
                      Analyser
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          2. MATCH ARENA (BOT MATCH / MULTIPLAYER) & ANALYSIS STUDIO
         ===================================================================== */}
      {(screen === "bot_match" || screen === "multiplayer_match" || screen === "analysis") && (
        <div className="flex-1 max-w-[1380px] w-full mx-auto p-3 sm:p-5 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
          {/* Left + Center: EvalBar + PlayerBars + Chessboard */}
          <div className="flex flex-col gap-2.5 items-center">
            <div className="w-full max-w-[584px]">
              <PlayerBar
                name={topInfo.name}
                subtitle={topInfo.subtitle}
                avatarEmoji={topInfo.avatarEmoji}
                color={topColor}
                isTurn={status.turn === topColor && !status.isGameOver}
                captured={topInfo.captured}
                materialAdvantage={topInfo.materialAdvantage}
                clockMs={topInfo.clockMs}
                clockActive={topInfo.clockActive}
                speechBubble={topInfo.speechBubble}
              />
            </div>

            <div className="flex items-center gap-2.5">
              {(screen === "analysis" || (screen === "bot_match" && showEvalInMatch)) && (
                <EvalBar
                  evalCpWhite={analysis?.evalCpWhite ?? 0}
                  mateWhite={analysis?.mateWhite ?? null}
                  winPercentWhite={analysis?.winPercentWhite ?? 50}
                  orientation={orientation}
                />
              )}

              <Board2D
                fen={currentNode.fen}
                turnColor={status.turn}
                movableColor={movableColor}
                orientation={orientation}
                dests={dests}
                lastMove={lastMove}
                isCheck={status.isCheck}
                theme={boardTheme}
                autoShapes={autoShapes}
                onMove={handleBoardMove}
              />
            </div>

            <div className="w-full max-w-[584px]">
              <PlayerBar
                name={bottomInfo.name}
                subtitle={bottomInfo.subtitle}
                avatarEmoji={bottomInfo.avatarEmoji}
                color={bottomColor}
                isTurn={status.turn === bottomColor && !status.isGameOver}
                captured={bottomInfo.captured}
                materialAdvantage={bottomInfo.materialAdvantage}
                clockMs={bottomInfo.clockMs}
                clockActive={bottomInfo.clockActive}
                speechBubble={bottomInfo.speechBubble}
              />
            </div>

            {/* Quick Board Theme & Flip Toolbar */}
            <div className="w-full max-w-[584px] flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800/80 text-xs">
              <div className="flex items-center gap-1.5">
                {(["emerald", "classic_wood", "slate", "obsidian"] as BoardTheme[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setBoardTheme(t)}
                    className={`px-2 py-1 rounded-md border text-[11px] capitalize ${
                      boardTheme === t
                        ? "bg-zinc-800 border-amber-500/60 text-amber-300"
                        : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {t.replace("_", " ")}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {screen === "bot_match" && (
                  <button
                    type="button"
                    onClick={() => setShowEvalInMatch((v) => !v)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                  >
                    <Eye className="w-3.5 h-3.5" /> {showEvalInMatch ? "Masquer Éval" : "Voir Éval"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOrientation((o) => (o === "white" ? "black" : "white"))}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                >
                  <FlipVertical2 className="w-3.5 h-3.5" /> Retourner
                </button>
              </div>
            </div>
          </div>

          {/* Right Side Contextual Panel */}
          <aside className="w-full lg:w-[430px] flex flex-col gap-3.5">
            {/* Opening Badge */}
            <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 px-3.5 py-2.5 flex items-center justify-between">
              <div className="text-xs truncate">
                <span className="text-zinc-400">Ouverture : </span>
                <span className="font-semibold text-amber-300">
                  {currentOpening
                    ? `${currentOpening.eco} — ${currentOpening.name}`
                    : "Position initiale"}
                </span>
              </div>
            </div>

            {/* ---------------- MULTIPLAYER MATCH SIDEBAR ---------------- */}
            {screen === "multiplayer_match" && (
              <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-4 space-y-3.5">
                {!liveRoom ? (
                  <div className="space-y-2 text-xs">
                    <p className="text-zinc-400">Connexion à la salle multijoueur...</p>
                    {wsError && <p className="text-red-400">{wsError}</p>}
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs text-zinc-400">Salle : </span>
                        <span className="font-mono font-bold text-sm text-emerald-400">
                          {liveRoom.roomCode}
                        </span>
                      </div>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                        Tu joues :{" "}
                        {liveRoom.yourColor === "white"
                          ? "♔ Blancs"
                          : liveRoom.yourColor === "black"
                            ? "♚ Noirs"
                            : "👁️ Spectateur"}
                      </span>
                    </div>

                    {liveRoom.status === "waiting" && (
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                        <p className="text-xs text-emerald-200 font-medium">
                          Envoie ce lien à ton ami (ou ouvre-le dans un 2e onglet) pour démarrer :
                        </p>
                        <button
                          type="button"
                          onClick={copyInviteUrl}
                          className="w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                        >
                          {copiedLink ? (
                            <>
                              <Check className="w-4 h-4" /> Lien copié dans le presse-papier !
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" /> Copier le lien d'invitation (
                              {liveRoom.roomCode})
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {wsError && (
                      <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-800 text-xs text-red-200">
                        {wsError}
                      </div>
                    )}

                    {/* Move Sheet */}
                    <div className="max-h-56 overflow-y-auto rounded-lg bg-zinc-950 border border-zinc-800 p-2 text-xs font-mono space-y-1">
                      {moveRows.length === 0 ? (
                        <div className="text-zinc-500 text-center py-4 font-sans">
                          Les Blancs commencent dès que les 2 joueurs sont présents.
                        </div>
                      ) : (
                        moveRows.map((r) => (
                          <div
                            key={r.moveNo}
                            className="grid grid-cols-7 px-2 py-0.5 rounded hover:bg-zinc-900"
                          >
                            <span className="col-span-1 text-zinc-500">{r.moveNo}.</span>
                            <span className="col-span-3 text-zinc-100">{r.white}</span>
                            <span className="col-span-3 text-zinc-300">{r.black ?? ""}</span>
                          </div>
                        ))
                      )}
                    </div>

                    {liveRoom.status === "active" && liveRoom.yourColor !== "spectator" && (
                      <button
                        type="button"
                        onClick={() =>
                          wsRef.current?.send(
                            JSON.stringify({
                              type: "resign",
                              sessionId,
                              roomCode: liveRoom.roomCode,
                            }),
                          )
                        }
                        className="w-full py-2 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-800/70 text-red-200 text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <Flag className="w-3.5 h-3.5" /> Abandonner la partie
                      </button>
                    )}

                    {liveRoom.status === "finished" && (
                      <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 space-y-2.5">
                        <div className="text-sm font-bold text-amber-300">
                          Partie terminée —{" "}
                          {liveRoom.winner === "draw"
                            ? "Match Nul"
                            : `Victoire des ${liveRoom.winner === "white" ? "Blancs" : "Noirs"}`}{" "}
                          ({liveRoom.reason})
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              wsRef.current?.send(
                                JSON.stringify({
                                  type: "rematch",
                                  sessionId,
                                  roomCode: liveRoom.roomCode,
                                }),
                              )
                            }
                            className="py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs"
                          >
                            Revanche (Couleurs inversées)
                          </button>
                          <button
                            type="button"
                            onClick={() => openPgnInAnalysis(liveRoom.movesSan.join(" "))}
                            className="py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs"
                          >
                            Analyser au Labo
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* ---------------- BOT MATCH SIDEBAR ---------------- */}
            {screen === "bot_match" && (
              <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-4 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-200">Feuille de Partie</span>
                  <span className="text-[11px] text-zinc-400">
                    {botMeta.emoji} {botMeta.label} • {botElo} Elo
                  </span>
                </div>

                <div className="max-h-52 overflow-y-auto rounded-lg bg-zinc-950 border border-zinc-800 p-2 text-xs font-mono space-y-1">
                  {moveRows.length === 0 ? (
                    <div className="text-zinc-500 text-center py-4 font-sans">
                      Joue ton premier coup sur l'échiquier !
                    </div>
                  ) : (
                    moveRows.map((r) => (
                      <div
                        key={r.moveNo}
                        className="grid grid-cols-7 px-2 py-0.5 rounded hover:bg-zinc-900"
                      >
                        <span className="col-span-1 text-zinc-500">{r.moveNo}.</span>
                        <span className="col-span-3 text-zinc-100">{r.white}</span>
                        <span className="col-span-3 text-zinc-300">{r.black ?? ""}</span>
                      </div>
                    ))
                  )}
                </div>

                {/* Instant Stockfish Visual Hints */}
                {!botMatchFinishedReason && !status.isGameOver && (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => void handleStockfishHint(1)}
                        className="py-2 px-2.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <Lightbulb className="w-3.5 h-3.5" /> Indice 1 (Pièce)
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleStockfishHint(2)}
                        className="py-2 px-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Indice 2 (Flèche Stockfish)
                      </button>
                    </div>

                    {hintBanner && (
                      <div className="p-2.5 rounded-lg bg-zinc-950 border border-amber-500/40 text-xs text-amber-200 leading-relaxed">
                        {hintBanner}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          // Undo Bot move + Human move
                          treeRef.current.goBack();
                          treeRef.current.goBack();
                          bumpTree();
                        }}
                        className="py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium flex items-center justify-center gap-1.5"
                      >
                        <Undo2 className="w-3.5 h-3.5" /> Reprendre coup
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setBotMatchFinishedReason("Abandon");
                          soundEngine.playGameEnd(false);
                        }}
                        className="py-2 rounded-lg bg-red-950/50 hover:bg-red-900/60 border border-red-800/60 text-red-200 text-xs font-medium flex items-center justify-center gap-1.5"
                      >
                        <Flag className="w-3.5 h-3.5" /> Abandonner
                      </button>
                    </div>
                  </div>
                )}

                {(botMatchFinishedReason || status.isGameOver) && (
                  <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 space-y-2.5">
                    <div className="text-sm font-bold text-amber-300">
                      Fin de partie : {botMatchFinishedReason ?? "Terminée"}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => startBotMatch(humanColor === "white" ? "black" : "white")}
                        className="py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs"
                      >
                        Revanche
                      </button>
                      <button
                        type="button"
                        onClick={() => setScreen("analysis")}
                        className="py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-zinc-950 font-bold text-xs"
                      >
                        Analyser (Game Review)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ---------------- ANALYSIS STUDIO SIDEBAR ---------------- */}
            {screen === "analysis" && (
              <>
                {/* Stockfish Top 3 MultiPV Lines */}
                <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400">
                      ⚡ Lignes Stockfish NNUE (MultiPV 3)
                    </span>
                    <label className="flex items-center gap-1.5 text-[11px] text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showEngineArrows}
                        onChange={(e) => setShowEngineArrows(e.target.checked)}
                        className="accent-emerald-500"
                      />
                      Flèches sur plateau
                    </label>
                  </div>

                  <div className="space-y-1.5">
                    {!analysis || analysis.lines.length === 0 ? (
                      <div className="text-xs text-zinc-500 py-2">Calcul Stockfish...</div>
                    ) : (
                      analysis.lines.map((line, idx) => {
                        const scoreTxt =
                          line.mateWhite !== null
                            ? `M${line.mateWhite}`
                            : `${line.evalCpWhite >= 0 ? "+" : ""}${(
                                line.evalCpWhite / 100
                              ).toFixed(2)}`;
                        const badgeColors = [
                          "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
                          "bg-sky-500/20 text-sky-300 border-sky-500/40",
                          "bg-amber-500/20 text-amber-300 border-amber-500/40",
                        ];
                        return (
                          <button
                            key={line.multipv}
                            type="button"
                            onClick={() => handleBoardMove(line.bestUci)}
                            title="Cliquer pour jouer ce coup dans l'arbre de variantes"
                            className="w-full flex items-center gap-2 p-2 rounded-lg bg-zinc-950 hover:bg-zinc-800/80 border border-zinc-800 text-left transition"
                          >
                            <span
                              className={`px-1.5 py-0.5 rounded border font-mono font-bold text-[11px] shrink-0 ${
                                badgeColors[idx] ?? badgeColors[2]
                              }`}
                            >
                              {scoreTxt}
                            </span>
                            <span className="text-xs font-mono text-zinc-200 truncate">
                              {line.pvSan.join(" ")}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Move Navigation & Interactive Variation Tree */}
                <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-100">
                      Arbre de Coups & Variantes
                    </span>
                    <div className="flex items-center gap-1">
                      <NavIconBtn
                        onClick={() => {
                          treeRef.current.goToStart();
                          bumpTree();
                        }}
                      >
                        <ChevronsLeft className="w-3.5 h-3.5" />
                      </NavIconBtn>
                      <NavIconBtn
                        onClick={() => {
                          treeRef.current.goBack();
                          bumpTree();
                        }}
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </NavIconBtn>
                      <NavIconBtn
                        onClick={() => {
                          treeRef.current.goForward();
                          bumpTree();
                        }}
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </NavIconBtn>
                      <NavIconBtn
                        onClick={() => {
                          treeRef.current.goToEnd();
                          bumpTree();
                        }}
                      >
                        <ChevronsRight className="w-3.5 h-3.5" />
                      </NavIconBtn>
                      <NavIconBtn
                        onClick={() => {
                          treeRef.current = new GameTree();
                          bumpTree();
                        }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </NavIconBtn>
                    </div>
                  </div>

                  <div className="min-h-[84px] max-h-40 overflow-y-auto rounded-lg bg-zinc-950 border border-zinc-800 p-2.5 leading-relaxed">
                    {treeRef.current.root.children.length === 0 ? (
                      <p className="text-xs text-zinc-500">
                        Joue librement sur le plateau ou importe une partie Chess.com ci-dessous.
                        Reviens sur n'importe quel coup et joue une autre idée pour créer une
                        variante !
                      </p>
                    ) : (
                      renderSequenceFromParent(treeRef.current.root.id)
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => startBotMatch(status.turn, currentNode.fen)}
                    className="w-full py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500 hover:text-zinc-950 border border-amber-500/40 text-amber-300 font-semibold text-xs transition"
                  >
                    ⚔️ Jouer cette position exacte contre le Bot ({botElo} Elo)
                  </button>
                </div>

                {/* 1-Click Chess.com Import + Raw PGN */}
                <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-3.5 space-y-2.5">
                  <div className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                    <Download className="w-3.5 h-3.5 text-emerald-400" /> Importer depuis Chess.com
                    (Sans clé API)
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={chessComUser}
                      onChange={(e) => setChessComUser(e.target.value)}
                      placeholder="Pseudo Chess.com (ex: Hikaru)"
                      className="flex-1 rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      disabled={importingChessCom}
                      onClick={() => void handleImportChessCom()}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs"
                    >
                      {importingChessCom ? "..." : "Chercher"}
                    </button>
                  </div>

                  {importError && <p className="text-[11px] text-red-400">{importError}</p>}

                  {importedGames.length > 0 && (
                    <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
                      {importedGames.map((g, i) => (
                        <button
                          key={`${g.url}-${i}`}
                          type="button"
                          onClick={() => openPgnInAnalysis(g.pgn)}
                          className="w-full flex items-center justify-between p-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-left text-[11px]"
                        >
                          <span className="truncate pr-2 text-zinc-200">
                            {g.white} ({g.whiteRating}) vs {g.black} ({g.blackRating})
                          </span>
                          <span className="text-emerald-400 font-semibold shrink-0 uppercase">
                            {g.timeClass}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-1.5 pt-1">
                    <input
                      type="text"
                      value={pgnInput}
                      onChange={(e) => setPgnInput(e.target.value)}
                      placeholder="Ou colle un PGN brut ici..."
                      className="flex-1 rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (pgnInput.trim()) openPgnInAnalysis(pgnInput);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium"
                    >
                      Charger PGN
                    </button>
                  </div>
                </div>

                {/* Coach IA Enriched by Stockfish */}
                <div className="rounded-xl bg-zinc-900/90 border border-zinc-800 p-3.5 space-y-2.5">
                  <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Explication Pédagogique (Stockfish + LLM)
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={coachQuestion}
                      onChange={(e) => setCoachQuestion(e.target.value)}
                      placeholder="Pourquoi ce coup est-il meilleur ?"
                      className="flex-1 rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      disabled={coachLoading}
                      onClick={() => void handleAskCoachLlm()}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold text-xs shrink-0"
                    >
                      {coachLoading ? "Calcul..." : "Expliquer"}
                    </button>
                  </div>
                  {coachReply && (
                    <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap">
                      {coachReply}
                    </div>
                  )}
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* =====================================================================
          3. SETTINGS SCREEN
         ===================================================================== */}
      {screen === "settings" && (
        <div className="flex-1 max-w-xl w-full mx-auto px-4 py-8">
          <div className="rounded-2xl bg-zinc-900/90 border border-white/10 p-6 space-y-5 text-xs">
            <div>
              <h2 className="text-lg font-bold text-white">Paramètres GambitLab & Providers IA</h2>
              <p className="text-zinc-400 mt-0.5">
                Stockfish NNUE tourne nativement pour l'évaluation, les flèches et les indices. Le
                LLM ci-dessous sert uniquement aux explications rédigées.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-zinc-300 font-medium">URL Serveur GambitLab (ASUS)</label>
              <input
                type="text"
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-zinc-300 font-medium">Mode du Coach Rédactionnel (LLM)</label>
              <select
                value={aiMode}
                onChange={(e) => setAiMode(e.target.value as AIProviderMode)}
                className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5"
              >
                <option value="server_asus">
                  1. Serveur GambitLab ASUS (Ollama Qwen2.5:7b sur RTX 2070)
                </option>
                <option value="local_ollama">2. Ollama Local sur mon PC (localhost:11434)</option>
                <option value="byok_cloud">
                  3. Clé API Personnelle (OpenAI / Groq / OpenRouter / OmniRoute)
                </option>
                <option value="disabled">4. Pur Stockfish (Aucun LLM)</option>
              </select>
            </div>

            {aiMode === "local_ollama" && (
              <div className="space-y-2">
                <input
                  type="text"
                  value={localOllamaUrl}
                  onChange={(e) => setLocalOllamaUrl(e.target.value)}
                  placeholder="http://127.0.0.1:11434"
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 font-mono"
                />
                <input
                  type="text"
                  value={localModel}
                  onChange={(e) => setLocalModel(e.target.value)}
                  placeholder="qwen2.5:7b"
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 font-mono"
                />
              </div>
            )}

            {aiMode === "byok_cloud" && (
              <div className="space-y-2">
                <input
                  type="text"
                  value={byokBaseUrl}
                  onChange={(e) => setByokBaseUrl(e.target.value)}
                  placeholder="https://api.openai.com/v1"
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 font-mono"
                />
                <input
                  type="text"
                  value={byokModel}
                  onChange={(e) => setByokModel(e.target.value)}
                  placeholder="gpt-4o-mini"
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 font-mono"
                />
                <input
                  type="password"
                  value={byokApiKey}
                  onChange={(e) => setByokApiKey(e.target.value)}
                  placeholder="sk-..."
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 font-mono"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => setScreen("home")}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold"
            >
              Enregistrer et retourner à l'accueil
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function NavIconBtn({ children, onClick }: { children: JSX.Element; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
    >
      {children}
    </button>
  );
}
