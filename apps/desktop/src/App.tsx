import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Bot,
  Check,
  Copy,
  FileUp,
  Flag,
  FlaskConical,
  FlipVertical2,
  History,
  Lightbulb,
  MessageCircle,
  Play,
  Radar,
  RotateCcw,
  Settings as SettingsIcon,
  Swords,
  Undo2,
  Users,
  Volume2,
  VolumeX,
  WifiOff,
} from "lucide-react";
import {
  describeMove,
  describePosition,
  detectOpening,
  evalInWords,
  findCoachErrors,
  frenchSan,
  GameTree,
  getMaterialSummary,
  INITIAL_FEN,
  parsePgnHeaders,
  positionFacts,
} from "@gambitlab/chess-core";
import { askCoach } from "@gambitlab/ai-coach";
import {
  BOT_PLAYSTYLE_CATALOG,
  type BotPlaystyle,
  type CriticalBlunderPuzzle,
  type EngineAnalyzeResponse,
  type GameReviewResponse,
  type PlayerProfile,
  type RoomStatePayload,
  type ServerHealthStatus,
  type ServerWsEvent,
} from "@gambitlab/protocol";
import { Board2D, type BoardArrowShape } from "./components/Board2D";
import { ChessComScannerView } from "./components/ChessComScannerView";
import { CoachPanel, type CoachMessage } from "./components/CoachPanel";
import { EvalBar } from "./components/EvalBar";
import { GameRow, GamesScreen } from "./components/GamesScreen";
import { PlayerBar } from "./components/PlayerBar";
import { ProfileModal } from "./components/ProfileModal";
import { ProfileScreen } from "./components/ProfileScreen";
import { ReviewPanel, verdictOf } from "./components/ReviewPanel";
import { UpdateBanner } from "./components/UpdateBanner";
import { SettingsScreen } from "./components/SettingsScreen";
import { Avatar, Btn, Card, ChessKnight, INPUT, SideDot } from "./components/ui";
import { soundEngine } from "./audio/sounds";
import { APP_VERSION, apiFetch, clientHeaders, clientId } from "./bridge/identity";
import { copyTextUniversal } from "./bridge/clipboard";
import { resolveDefaultServerUrl, resolveWsUrl } from "./bridge/platform";
import {
  fetchBotMove,
  fetchChessComProfile,
  fetchEngineAnalysis,
  fetchFullGameReview,
} from "./bridge/engine";
import {
  deleteGameRecord,
  getTabSessionId,
  loadSavedGames,
  loadSettings,
  saveGameRecords,
  saveSettings,
  toPublicProfile,
  type AppSettings,
  type PlayerResult,
  type SavedGameRecord,
} from "./bridge/storage";

type Side = "white" | "black";
type ScreenMode =
  | "home"
  | "games"
  | "bot_match"
  | "multiplayer_match"
  | "analysis"
  | "chesscom_scanner"
  | "profile"
  | "settings";

const TIME_PRESETS = [
  { label: "Sans pendule", initialSeconds: 0, incrementSeconds: 0 },
  { label: "Bullet 1+0", initialSeconds: 60, incrementSeconds: 0 },
  { label: "Blitz 3+2", initialSeconds: 180, incrementSeconds: 2 },
  { label: "Blitz 5+0", initialSeconds: 300, incrementSeconds: 0 },
  { label: "Rapide 10+0", initialSeconds: 600, incrementSeconds: 0 },
];

const END_REASON: Record<string, string> = {
  checkmate: "échec et mat",
  stalemate: "pat",
  timeout: "temps écoulé",
  resign: "abandon",
  insufficient: "matériel insuffisant",
};

interface BotMatch {
  id: string;
  startedAt: number;
  humanColor: Side;
  elo: number;
  playstyle: BotPlaystyle;
  timeIdx: number;
}

interface BarEval {
  evalCpWhite: number;
  mateWhite: number | null;
  winPercentWhite: number;
}

const EVEN: BarEval = { evalCpWhite: 0, mateWhite: null, winPercentWhite: 50 };
const opposite = (c: Side): Side => (c === "white" ? "black" : "white");
const sideLabel = (c: Side) => (c === "white" ? "Blancs" : "Noirs");
const sansOf = (nodes: Array<{ san: string | null }>) =>
  nodes.map((n) => n.san).filter((s): s is string => Boolean(s));

export function App() {
  const sessionId = useMemo(() => getTabSessionId(), []);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [screen, setScreen] = useState<ScreenMode>("home");
  const [orientation, setOrientation] = useState<Side>("white");
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const update = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);
  const serverUrl = settings.serverUrl ?? resolveDefaultServerUrl();
  const [byokApiKey, setByokApiKey] = useState("");
  const [health, setHealth] = useState<ServerHealthStatus | null>(null);
  const [games, setGames] = useState<SavedGameRecord[]>(loadSavedGames);
  const upsertGame = useCallback((r: SavedGameRecord) => setGames(saveGameRecords([r])), []);
  const [shownProfile, setShownProfile] = useState<{ name: string; profile: PlayerProfile } | null>(
    null,
  );
  const myName = settings.name.trim() || "Joueur";
  const myProfile = useMemo(() => toPublicProfile(settings, games), [settings, games]);

  // Match and analysis keep separate trees: opening one never alters the other.
  const matchTree = useRef(new GameTree());
  const analysisTree = useRef(new GameTree());
  const [treeVersion, setTreeVersion] = useState(0);
  const bumpTree = useCallback(() => setTreeVersion((v) => v + 1), []);

  // Bot match
  const [match, setMatch] = useState<BotMatch | null>(null);
  const [botThinking, setBotThinking] = useState(false);
  const [botError, setBotError] = useState<string | null>(null);
  const [botBubble, setBotBubble] = useState<string | null>(null);
  const [matchEnd, setMatchEnd] = useState<string | null>(null);
  const [botClocks, setBotClocks] = useState<{
    whiteMs: number | null;
    blackMs: number | null;
    syncedAt: number;
  }>({ whiteMs: null, blackMs: null, syncedAt: 0 });
  const turnStartedAt = useRef<number | null>(null);
  const [hintStage, setHintStage] = useState<0 | 1 | 2>(0);
  const [hintText, setHintText] = useState<string | null>(null);

  // Analysis
  const [review, setReview] = useState<GameReviewResponse | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [live, setLive] = useState<EngineAnalyzeResponse | null>(null);
  const [pgnInput, setPgnInput] = useState("");
  const lastEval = useRef<BarEval>(EVEN);

  // Coach
  const [coachMessages, setCoachMessages] = useState<CoachMessage[]>([]);
  const [coachLoading, setCoachLoading] = useState(false);
  const coachEpoch = useRef(0);
  const resetCoach = useCallback(() => {
    coachEpoch.current++;
    setCoachMessages([]);
    setCoachLoading(false);
  }, []);

  // Multiplayer
  const wsRef = useRef<WebSocket | null>(null);
  const roomCodeRef = useRef<string | null>(null);
  const reconnects = useRef(0);
  const ensureWsRef = useRef<() => Promise<WebSocket>>(() => Promise.reject(new Error("init")));
  const joinMessage = useRef<(code: string) => string>(() => "");
  const [roomCodeInput, setRoomCodeInput] = useState("");
  const [room, setRoom] = useState<(RoomStatePayload & { receivedAt: number }) | null>(null);
  const [wsError, setWsError] = useState<string | null>(null);
  const [copied, setCopied] = useState<"code" | "link" | null>(null);

  useEffect(() => {
    soundEngine.muted = settings.muted;
    soundEngine.volume = settings.volume;
  }, [settings.muted, settings.volume]);

  const playMoveSound = useCallback(
    (mate: boolean, check: boolean, capture?: boolean, castle?: boolean) => {
      if (mate) soundEngine.playGameEnd(true);
      else if (check) soundEngine.playCheck();
      else if (castle) soundEngine.playCastle();
      else if (capture) soundEngine.playCapture();
      else soundEngine.playMove();
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      try {
        const res = await apiFetch(`${serverUrl.replace(/\/$/, "")}/api/health`);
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

  // ---------------------------------------------------------------- Chess.com
  const syncChessCom = useCallback(
    async (username: string): Promise<number> => {
      const p = await fetchChessComProfile(serverUrl, username, 50);
      const known = new Set(loadSavedGames().map((g) => g.id));
      const fresh = p.recentGames
        .map(
          (g): SavedGameRecord => ({
            id: `cc_${g.id}`,
            timestamp: g.endTime * 1000,
            playedAt: new Date(g.endTime * 1000).toLocaleString("fr-FR"),
            mode: "chesscom",
            whiteName: `${g.white} (${g.whiteRating})`,
            blackName: `${g.black} (${g.blackRating})`,
            resultLabel: g.timeClass,
            playerResult: g.playerWon === null ? "draw" : g.playerWon ? "win" : "loss",
            playerColor: g.playerColor,
            pgn: g.pgn,
          }),
        )
        .filter((g) => !known.has(g.id));
      if (fresh.length > 0) setGames(saveGameRecords(fresh));
      const { recentGames: _unused, ...profile } = p;
      update({ chesscom: { ...profile, syncedAt: Date.now() } });
      return fresh.length;
    },
    [serverUrl, update],
  );

  // Keep a linked account up to date on launch
  useEffect(() => {
    const cc = settings.chesscom;
    if (cc && Date.now() - cc.syncedAt > 10 * 60_000) void syncChessCom(cc.username).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // -------------------------------------------------------------- Multiplayer
  const ensureWs = useCallback((): Promise<WebSocket> => {
    return new Promise((resolve, reject) => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        resolve(wsRef.current);
        return;
      }
      const ws = new WebSocket(resolveWsUrl(serverUrl));
      wsRef.current = ws;
      ws.onmessage = (msg) => {
        let evt: ServerWsEvent;
        try {
          evt = JSON.parse(String(msg.data)) as ServerWsEvent;
        } catch {
          return;
        }
        if (evt.type === "error") setWsError(evt.message);
        if (evt.type !== "room_state") return;
        const state = evt;
        reconnects.current = 0;
        roomCodeRef.current = state.status === "finished" ? null : state.roomCode;
        setRoom((prev) => {
          if (prev && state.movesUci.length > prev.movesUci.length) {
            const san = state.movesSan[state.movesSan.length - 1] ?? "";
            playMoveSound(
              state.reason === "checkmate",
              san.includes("+"),
              san.includes("x"),
              san.startsWith("O-O"),
            );
          }
          return { ...state, receivedAt: Date.now() };
        });
        setWsError(null);
        if (state.yourColor === "spectator") return;
        setOrientation(state.yourColor);

        // Saved after every move, so even an interrupted game is kept
        if (state.movesSan.length > 0) {
          const tree = new GameTree();
          for (const uci of state.movesUci) tree.playUci(uci);
          const finished = state.status === "finished";
          const result: PlayerResult | undefined = !finished
            ? undefined
            : state.winner === "draw"
              ? "draw"
              : state.winner === state.yourColor
                ? "win"
                : "loss";
          const known = loadSavedGames().find((g) => g.id === `mp_${state.gameId}`);
          const now = Date.now();
          upsertGame({
            id: `mp_${state.gameId}`,
            timestamp: known?.timestamp ?? now,
            playedAt: known?.playedAt ?? new Date(now).toLocaleString("fr-FR"),
            mode: "multiplayer",
            whiteName: state.players.white ?? "Blancs",
            blackName: state.players.black ?? "Noirs",
            resultLabel: finished ? (END_REASON[state.reason ?? ""] ?? "Terminée") : "Non terminée",
            playerResult: result,
            playerColor: state.yourColor,
            inProgress: !finished,
            openingName: detectOpening(state.movesSan)?.name,
            accuracy: known?.accuracy,
            pgn: tree.toPgn(),
          });
        }
      };
      ws.onclose = (e) => {
        if (wsRef.current !== ws) return;
        wsRef.current = null;
        if (e.code === 4403) roomCodeRef.current = null; // blocked by the server: keep its message
        const code = roomCodeRef.current;
        if (!code) return;
        if (++reconnects.current > 15) {
          setWsError("Connexion au serveur impossible.");
          return;
        }
        setWsError("Connexion perdue, reconnexion...");
        setTimeout(() => {
          if (roomCodeRef.current !== code || wsRef.current) return;
          ensureWsRef.current()
            .then((next) => next.send(joinMessage.current(code)))
            .catch(() => {});
        }, 2000);
      };
      ws.onopen = () => resolve(ws);
      ws.onerror = () => reject(new Error("Connexion au serveur impossible."));
    });
  }, [serverUrl, playMoveSound, upsertGame]);

  ensureWsRef.current = ensureWs;
  joinMessage.current = (roomCode) =>
    JSON.stringify({ type: "join_room", sessionId, clientId: clientId(), appVersion: APP_VERSION, roomCode, playerName: myName, profile: myProfile });

  const sendWs = (payload: Record<string, unknown>) =>
    wsRef.current?.send(JSON.stringify({ sessionId, ...payload }));

  const openRoom = async (payload: Record<string, unknown>) => {
    setWsError(null);
    setRoom(null);
    roomCodeRef.current = null;
    setScreen("multiplayer_match");
    try {
      const ws = await ensureWs();
      ws.send(JSON.stringify({ sessionId, clientId: clientId(), appVersion: APP_VERSION, playerName: myName, profile: myProfile, ...payload }));
    } catch (err) {
      setWsError(err instanceof Error ? err.message : "Connexion impossible.");
    }
  };

  const createRoom = () => {
    const preset = TIME_PRESETS[settings.mpTimeIdx]!;
    void openRoom({
      type: "create_room",
      initialSeconds: preset.initialSeconds || 600,
      incrementSeconds: preset.incrementSeconds,
      preferredColor: "random",
    });
  };
  const joinRoom = (raw: string) => {
    const code = raw.trim().toUpperCase();
    if (code) void openRoom({ type: "join_room", roomCode: code });
  };

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("room");
    if (code) joinRoom(code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copy = async (kind: "code" | "link") => {
    if (!room) return;
    const text =
      kind === "code"
        ? room.roomCode
        : `${window.location.origin}${window.location.pathname}?room=${room.roomCode}`;
    if (await copyTextUniversal(text)) {
      setCopied(kind);
      setTimeout(() => setCopied(null), 2200);
    } else {
      setWsError("Copie bloquée par le navigateur : sélectionne le code à la main.");
    }
  };

  // ----------------------------------------------------------- Active position
  const mpTree = useMemo(() => {
    if (!room) return null;
    const tree = new GameTree();
    for (const uci of room.movesUci) tree.playUci(uci);
    return tree;
  }, [room]);
  const tree =
    screen === "multiplayer_match"
      ? (mpTree ?? new GameTree())
      : screen === "bot_match"
        ? matchTree.current
        : analysisTree.current;
  const node = tree.current;
  const fen = node.fen;
  const status = useMemo(() => tree.getStatus(), [tree, fen]);
  const dests = useMemo(() => tree.getLegalDests(), [tree, fen]);
  const path = tree.getPathToCurrent();
  const sans = useMemo(
    () => sansOf(path),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tree, node.id, treeVersion],
  );
  const opening = useMemo(() => detectOpening(sans), [sans]);
  const showSan = useCallback(
    (san: string) => (settings.notation === "fr" ? frenchSan(san) : san),
    [settings.notation],
  );

  const matched = useMemo(() => {
    if (screen !== "analysis" || !review || node.ply === 0) return null;
    const c = review.plies[node.ply - 1];
    return c && c.fenAfter === fen ? c : null;
  }, [screen, review, node.ply, fen]);

  useEffect(() => setPreviewing(false), [fen, screen]);

  // During a bot match, only evaluate when it is the human's turn: the bar then moves once per
  // full exchange instead of bouncing between the two half-moves.
  const shouldEvaluate =
    screen === "analysis" ||
    (screen === "bot_match" && match !== null && !matchEnd && status.turn === match.humanColor);

  useEffect(() => {
    setHintStage(0);
    setHintText(null);
    if (!shouldEvaluate) return;
    const controller = new AbortController();
    fetchEngineAnalysis(serverUrl, fen, sans, screen === "analysis" ? 13 : 10, 3, controller.signal)
      .then(setLive)
      .catch(() => {});
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldEvaluate, screen, serverUrl, fen]);

  const liveHere = live && live.fen === fen ? live : null;

  const barEval = useMemo((): BarEval => {
    let next: BarEval | null = null;
    if (status.isCheckmate) {
      const whiteWon = status.turn === "black";
      next = { evalCpWhite: whiteWon ? 10000 : -10000, mateWhite: 0, winPercentWhite: whiteWon ? 100 : 0 };
    } else if (status.isGameOver) next = EVEN;
    else if (matched) next = matched;
    else if (liveHere) next = liveHere;
    // No fresh number yet: keep the previous one instead of jumping back to 0
    if (next) lastEval.current = next;
    return next ?? lastEval.current;
  }, [status, matched, liveHere]);

  // ---------------------------------------------------------------- Bot match
  const saveMatch = useCallback(
    (m: BotMatch, end?: { label: string; result: PlayerResult }) => {
      const t = matchTree.current;
      if (t.root.children.length === 0) return;
      const bot = `Bot ${BOT_PLAYSTYLE_CATALOG[m.playstyle].label} (${m.elo})`;
      upsertGame({
        id: m.id,
        timestamp: m.startedAt,
        playedAt: new Date(m.startedAt).toLocaleString("fr-FR"),
        mode: "bot",
        whiteName: m.humanColor === "white" ? myName : bot,
        blackName: m.humanColor === "black" ? myName : bot,
        resultLabel: end?.label ?? "En cours",
        playerResult: end?.result,
        playerColor: m.humanColor,
        inProgress: !end,
        bot: { elo: m.elo, playstyle: m.playstyle },
        openingName: detectOpening(sansOf(t.getMainlineNodes()))?.name,
        pgn: t.toPgn(),
      });
    },
    [myName, upsertGame],
  );

  const endMatch = useCallback(
    (m: BotMatch, label: string, result: PlayerResult) => {
      setMatchEnd(label);
      turnStartedAt.current = null;
      saveMatch(m, { label, result });
    },
    [saveMatch],
  );

  /** Shared by human and bot moves: clocks, sound, end of game, save. */
  const afterMatchMove = useCallback(
    (m: BotMatch, mover: Side, played: { isCapture?: boolean; isCastle?: boolean }) => {
      const preset = TIME_PRESETS[m.timeIdx]!;
      if (preset.initialSeconds > 0) {
        const now = performance.now();
        const elapsed = turnStartedAt.current !== null ? now - turnStartedAt.current : 0;
        turnStartedAt.current = now;
        const key = mover === "white" ? "whiteMs" : "blackMs";
        setBotClocks((prev) =>
          prev[key] === null
            ? prev
            : {
                ...prev,
                [key]: Math.max(0, prev[key] - elapsed + preset.incrementSeconds * 1000),
                syncedAt: Date.now(),
              },
        );
      }
      const st = matchTree.current.getStatus();
      playMoveSound(st.isCheckmate, st.isCheck, played.isCapture, played.isCastle);
      if (st.isCheckmate) {
        endMatch(m, `Échec et mat, victoire des ${sideLabel(mover)}`, mover === m.humanColor ? "win" : "loss");
      } else if (st.isGameOver) {
        endMatch(m, st.isStalemate ? "Pat" : "Matériel insuffisant", "draw");
      } else {
        saveMatch(m);
      }
      bumpTree();
    },
    [bumpTree, endMatch, playMoveSound, saveMatch],
  );

  const startMatch = (
    color: Side | "random",
    opts: { fen?: string; resume?: SavedGameRecord } = {},
  ) => {
    const saved = opts.resume;
    const humanColor: Side =
      saved?.playerColor ?? (color === "random" ? (Math.random() < 0.5 ? "white" : "black") : color);
    const now = Date.now();
    const m: BotMatch = {
      id: saved?.id ?? `bot_${now}_${Math.random().toString(36).slice(2, 6)}`,
      startedAt: saved?.timestamp ?? now,
      humanColor,
      elo: saved?.bot?.elo ?? settings.botElo,
      playstyle: saved?.bot?.playstyle ?? settings.botPlaystyle,
      timeIdx: saved ? 0 : settings.botTimeIdx, // clocks are not kept across sessions
    };
    matchTree.current = new GameTree(opts.fen ?? INITIAL_FEN);
    if (saved) matchTree.current.loadPgnMoves(saved.pgn);
    const ms = TIME_PRESETS[m.timeIdx]!.initialSeconds * 1000 || null;
    turnStartedAt.current = null; // clocks start after the first move
    setBotClocks({ whiteMs: ms, blackMs: ms, syncedAt: now });
    setMatch(m);
    setOrientation(humanColor);
    setMatchEnd(null);
    setBotError(null);
    setBotBubble(null);
    lastEval.current = EVEN;
    resetCoach();
    setScreen("bot_match");
    bumpTree();
  };

  const resumeGame = (g: SavedGameRecord) => {
    if (match?.id === g.id && !matchEnd) {
      setOrientation(match.humanColor);
      setScreen("bot_match"); // still in memory: clocks intact
    } else {
      startMatch("white", { resume: g });
    }
  };

  useEffect(() => {
    if (screen !== "bot_match" || !match || matchEnd) return;
    const t = matchTree.current;
    const botColor = opposite(match.humanColor);
    const st = t.getStatus();
    if (st.isGameOver || st.turn !== botColor) return;

    let cancelled = false;
    setBotThinking(true);
    setBotError(null);
    void Promise.all([
      fetchBotMove(serverUrl, t.current.fen, sansOf(t.getPathToCurrent()), {
        engine: "maia2",
        elo: match.elo,
        adaptive: false,
        playstyle: match.playstyle,
      }),
      new Promise((r) => setTimeout(r, settings.botDelayMs)),
    ])
      .then(([res]) => {
        if (cancelled || !res.uci) return;
        const played = t.playUci(res.uci);
        if (!played) return;
        setBotBubble(res.flavorLine);
        afterMatchMove(match, botColor, played);
      })
      .catch(() => {
        if (!cancelled) setBotError("Le moteur ne répond pas. Vérifie la connexion au serveur.");
      })
      .finally(() => {
        if (!cancelled) setBotThinking(false);
      });
    return () => {
      cancelled = true;
      setBotThinking(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, treeVersion, match, matchEnd, serverUrl]);

  const takeBack = () => {
    if (!match) return;
    const t = matchTree.current;
    // Back to the human's previous turn, whoever is to move now
    t.goBack();
    if (t.getStatus().turn !== match.humanColor) t.goBack();
    t.current.children = []; // drop the undone line, else it stays the saved mainline
    saveMatch(match);
    bumpTree();
  };

  // ----------------------------------------------------------------- Analysis
  const openReview = useCallback(
    async (pgn: string, record?: SavedGameRecord) => {
      const fresh = new GameTree();
      const loaded = fresh.loadPgnMoves(pgn);
      fresh.goToStart();
      analysisTree.current = fresh;
      lastEval.current = EVEN;
      setOrientation(record?.playerColor ?? "white");
      resetCoach();
      setReview(null);
      setNotice(null);
      setReviewError(loaded === 0 ? "Fichier illisible : aucun coup valide trouvé." : null);
      setScreen("analysis");
      bumpTree();
      if (loaded === 0) return;

      setReviewLoading(true);
      try {
        const res = await fetchFullGameReview(serverUrl, pgn);
        if (analysisTree.current !== fresh) return; // another game was opened meanwhile
        setReview(res);
        if (record) {
          upsertGame({
            ...record,
            accuracy: { white: res.whiteSummary.accuracy, black: res.blackSummary.accuracy },
            openingName: record.openingName ?? res.opening?.name,
          });
        }
        fresh.goForward();
        bumpTree();
      } catch (err) {
        if (analysisTree.current === fresh) {
          setReviewError(`Bilan impossible : ${err instanceof Error ? err.message : "erreur serveur"}`);
        }
      } finally {
        if (analysisTree.current === fresh) setReviewLoading(false);
      }
    },
    [serverUrl, bumpTree, resetCoach, upsertGame],
  );

  const importPgnFile = async (file: File) => {
    const text = await file.text();
    const known = loadSavedGames().find((g) => g.pgn === text);
    const h = parsePgnHeaders(text);
    const now = Date.now();
    const record: SavedGameRecord = known ?? {
      id: `import_${now}`,
      timestamp: now,
      playedAt: new Date(now).toLocaleString("fr-FR"),
      mode: "imported",
      whiteName: h.white,
      blackName: h.black,
      resultLabel: h.result ?? "Importée",
      pgn: text,
    };
    const check = new GameTree();
    if (check.loadPgnMoves(text) > 0) upsertGame(record);
    void openReview(text, record);
  };

  const practiceBlunder = (p: CriticalBlunderPuzzle) => {
    analysisTree.current = new GameTree(p.fenBefore);
    lastEval.current = EVEN;
    setOrientation(p.playerColor);
    setReview(null);
    setReviewError(null);
    resetCoach();
    setNotice(`${p.gameLabel}, coup ${p.moveNumber}. À toi de trouver mieux que ${showSan(p.playedSan)}.`);
    setScreen("analysis");
    bumpTree();
  };

  const nav = useCallback(
    (where: "start" | "back" | "forward" | "end") => {
      const t = analysisTree.current;
      if (where === "start") t.goToStart();
      else if (where === "back") t.goBack();
      else if (where === "forward") t.goForward();
      else t.goToEnd();
      bumpTree();
    },
    [bumpTree],
  );

  const goToPly = (ply: number) => {
    analysisTree.current.goToStart();
    for (let i = 0; i < ply; i++) analysisTree.current.goForward(0);
    bumpTree();
  };

  const nextMistake = () => {
    if (!review) return;
    const bad = review.plies.filter((p) =>
      ["inaccuracy", "mistake", "blunder", "missed_win"].includes(p.classification),
    );
    const target = bad.find((p) => p.ply > node.ply) ?? bad[0];
    if (target) goToPly(target.ply);
  };

  const playBest = () => {
    if (!matched) return;
    analysisTree.current.goBack();
    analysisTree.current.playUci(matched.bestUci);
    bumpTree();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        screen !== "analysis" ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      )
        return;
      if (e.key === "ArrowLeft") nav("back");
      else if (e.key === "ArrowRight") nav("forward");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, nav]);

  // -------------------------------------------------------------- Board wiring
  const onBoardMove = useCallback(
    (uci: string) => {
      if (screen === "multiplayer_match") {
        if (room) sendWs({ type: "make_move", roomCode: room.roomCode, uci });
        return;
      }
      if (screen === "bot_match") {
        if (!match || matchEnd) return;
        const mover = matchTree.current.getStatus().turn;
        const played = matchTree.current.playUci(uci);
        if (played) afterMatchMove(match, mover, played);
        return;
      }
      const played = analysisTree.current.playUci(uci);
      if (!played) return;
      const st = analysisTree.current.getStatus();
      playMoveSound(st.isCheckmate, st.isCheck, played.isCapture, played.isCastle);
      bumpTree();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [screen, room, match, matchEnd, afterMatchMove, playMoveSound, bumpTree],
  );

  const movableColor: Side | "both" | "none" =
    screen === "bot_match"
      ? !match || matchEnd || status.turn !== match.humanColor
        ? "none"
        : match.humanColor
      : screen === "multiplayer_match"
        ? room?.status === "active" && room.yourColor === status.turn
          ? status.turn
          : "none"
        : previewing
          ? "none"
          : "both";

  const shapes = useMemo((): BoardArrowShape[] => {
    const arrow = (uci: string, brush: "green" | "red"): BoardArrowShape => ({
      orig: uci.slice(0, 2),
      dest: uci.slice(2, 4),
      brush,
    });
    if (screen === "analysis") {
      if (previewing && matched) return [arrow(matched.uci, "red"), arrow(matched.bestUci, "green")];
      const best = liveHere?.lines[0];
      return !review && settings.showEngineArrows && best && node.ply > 0
        ? [arrow(best.bestUci, "green")]
        : [];
    }
    const best = liveHere?.lines[0];
    if (screen === "bot_match" && best && hintStage > 0) {
      return hintStage === 1
        ? [{ orig: best.bestUci.slice(0, 2), brush: "yellow" }]
        : [arrow(best.bestUci, "green")];
    }
    return [];
  }, [screen, previewing, matched, liveHere, review, settings.showEngineArrows, node.ply, hintStage]);

  const lastMove = useMemo(
    (): [string, string] | undefined =>
      node.uci && !previewing ? [node.uci.slice(0, 2), node.uci.slice(2, 4)] : undefined,
    [node.uci, previewing],
  );
  const boardFen = previewing && matched ? matched.fenBefore : fen;

  // -------------------------------------------------------------- Coach & hints
  const analysisHere = async (): Promise<EngineAnalyzeResponse | null> => {
    if (liveHere) return liveHere;
    try {
      const res = await fetchEngineAnalysis(serverUrl, fen, sans, 12, 3);
      setLive(res);
      return res;
    } catch {
      return null;
    }
  };

  const showHint = async (stage: 1 | 2) => {
    const top = (await analysisHere())?.lines[0];
    if (!top) {
      setHintText("Le moteur ne répond pas.");
      return;
    }
    setHintStage(stage);
    setHintText(
      stage === 1
        ? `Regarde ta pièce entourée, en ${top.bestUci.slice(0, 2)}.`
        : `${describeMove(fen, top.bestUci)}.`,
    );
  };

  const ask = async (question: string) => {
    const epoch = coachEpoch.current;
    const history = coachMessages.slice(-4);
    setCoachMessages((m) => [...m, { role: "player", text: question }]);
    setCoachLoading(true);
    const reply = (text: string) => {
      if (epoch === coachEpoch.current) setCoachMessages((m) => [...m, { role: "coach", text }]);
    };
    try {
      // On a reviewed move, talk about the decision (position before it); otherwise about the board
      const top = matched ? undefined : (await analysisHere())?.lines[0];
      const before = path[path.length - 2]?.fen ?? tree.root.fen;
      const bestMoveText = matched?.bestText ?? (top ? describeMove(fen, top.bestUci) : undefined);
      const coachFen = matched?.fenBefore ?? fen;
      const player = screen === "bot_match" && match ? match.humanColor : orientation;
      const evalText = matched
        ? evalInWords(matched.evalCpWhite, matched.mateWhite)
        : top
          ? evalInWords(top.evalCpWhite, top.mateWhite)
          : null;
      // In words: small models misread raw numbers
      const facts = [
        ...(evalText ? [`Évaluation de Stockfish : ${evalText}.`] : []),
        ...positionFacts(coachFen, player),
      ];
      // Every move the coach is told about, with the position it is played in
      const known: Array<{ fenBefore: string; uci: string }> = [];
      if (matched) known.push({ fenBefore: coachFen, uci: matched.uci }, { fenBefore: coachFen, uci: matched.bestUci });
      else if (node.uci) known.push({ fenBefore: before, uci: node.uci });
      const line = new GameTree(coachFen);
      const planText: string[] = [];
      for (const uci of top?.pvUci.slice(0, 4) ?? []) {
        const at = line.current.fen;
        if (!line.playUci(uci)) break;
        known.push({ fenBefore: at, uci });
        planText.push(describeMove(at, uci));
      }
      const askOnce = (q: string) => askCoach(
        {
          fen: coachFen,
          boardText: describePosition(coachFen),
          facts,
          planText,
          openingName: opening?.name,
          lastMoveText: matched?.playedText ?? (node.uci ? describeMove(before, node.uci) : undefined),
          bestMoveSan: matched?.bestSan ?? top?.bestSan,
          bestMoveText,
          classification: matched?.classification,
          playerColor: player,
          history: history.map((h) => ({ ...h, text: h.text.slice(0, 1500) })),
          question: q.slice(0, 1000),
        },
        {
          mode: settings.aiMode,
          serverBaseUrl: serverUrl,
          headers: clientHeaders(),
          localOllamaUrl: settings.localOllamaUrl,
          localModel: settings.localModel,
          byokBaseUrl: settings.byokBaseUrl,
          byokModel: settings.byokModel,
          byokApiKey,
        },
      );
      let res = await askOnce(question);
      let errors = findCoachErrors(res.explanation, coachFen, known);
      if (errors.length > 0) {
        res = await askOnce(
          `${question}\n(Ta réponse précédente citait des éléments faux : ${errors.join(", ")}. Recommence sans eux.)`,
        );
        errors = findCoachErrors(res.explanation, coachFen, known);
      }
      const answer =
        errors.length === 0
          ? res.explanation
          : `Voici ce qui est sûr dans cette position :\n${facts.map((f) => `• ${f}`).join("\n")}`;
      // Small LLMs can misquote squares: the exact engine move always closes the answer
      reply(bestMoveText ? `${answer}\n\nStockfish conseille : ${bestMoveText}.` : answer);
    } catch (err) {
      reply(err instanceof Error ? err.message : "Le coach ne répond pas.");
    } finally {
      if (epoch === coachEpoch.current) setCoachLoading(false);
    }
  };

  // ------------------------------------------------------------------- Players
  const material = useMemo(() => getMaterialSummary(boardFen), [boardFen]);
  const myAvatar = <Avatar avatar={settings.avatar} color={settings.avatarColor} />;

  const renderPlayer = (side: Side) => {
    const common = {
      color: side,
      isTurn: status.turn === side && !status.isGameOver,
      captured: side === "white" ? material.capturedByWhite : material.capturedByBlack,
      materialAdvantage: Math.max(0, side === "white" ? material.netWhite : -material.netWhite),
    };
    if (screen === "multiplayer_match" && room) {
      const name = room.players[side];
      const profile = room.profiles[side];
      return (
        <PlayerBar
          {...common}
          name={name ?? "En attente d'un joueur..."}
          subtitle={room.yourColor === side ? "Toi" : undefined}
          avatar={
            <Avatar avatar={profile?.avatar ?? "knight"} color={profile?.color ?? "slate"} />
          }
          onShowProfile={name && profile ? () => setShownProfile({ name, profile }) : undefined}
          baseClockMs={side === "white" ? room.clocks.whiteMs : room.clocks.blackMs}
          clockSyncedAt={room.receivedAt}
          clockActive={room.status === "active" && room.clocks.activeColor === side}
        />
      );
    }
    if (screen === "bot_match" && match) {
      const isBot = side !== match.humanColor;
      const meta = BOT_PLAYSTYLE_CATALOG[match.playstyle];
      return (
        <PlayerBar
          {...common}
          name={isBot ? `Bot ${meta.label}` : myName}
          subtitle={isBot ? `${match.elo} Elo` : undefined}
          avatar={
            isBot ? (
              <div className="w-9 h-9 rounded-xl bg-zinc-700 text-zinc-100 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
            ) : (
              myAvatar
            )
          }
          onShowProfile={isBot ? undefined : () => setShownProfile({ name: myName, profile: myProfile })}
          baseClockMs={side === "white" ? botClocks.whiteMs : botClocks.blackMs}
          clockSyncedAt={botClocks.syncedAt}
          clockActive={matchTree.current.root.children.length > 0 && !matchEnd && status.turn === side}
          onTimeout={() => {
            if (matchEnd) return;
            endMatch(
              match,
              `Temps écoulé, victoire des ${sideLabel(opposite(side))}`,
              isBot ? "win" : "loss",
            );
            soundEngine.playGameEnd(isBot);
          }}
          speechBubble={
            isBot && settings.showBotChat ? (botThinking ? "Je réfléchis..." : botBubble) : null
          }
        />
      );
    }
    const headers = review?.headers;
    const summary = side === "white" ? review?.whiteSummary : review?.blackSummary;
    return (
      <PlayerBar
        {...common}
        name={(side === "white" ? headers?.white : headers?.black) ?? sideLabel(side)}
        subtitle={summary ? `${summary.accuracy}%` : undefined}
        avatar={<Avatar avatar="knight" color={side === "white" ? "amber" : "slate"} />}
        baseClockMs={null}
      />
    );
  };

  // ---------------------------------------------------------------- Move lists
  const moveList = (empty: string): ReactNode => (
    <div className="max-h-52 overflow-y-auto rounded-xl bg-zinc-950 border border-zinc-800 p-2 text-sm">
      {sans.length === 0 ? (
        <p className="text-zinc-500 text-center py-3">{empty}</p>
      ) : (
        Array.from({ length: Math.ceil(sans.length / 2) }, (_, i) => (
          <div key={i} className="grid grid-cols-[2.5rem_1fr_1fr] px-2 py-0.5">
            <span className="text-zinc-500">{i + 1}.</span>
            <span className="text-zinc-100">{showSan(sans[i * 2]!)}</span>
            <span className="text-zinc-300">{sans[i * 2 + 1] ? showSan(sans[i * 2 + 1]!) : ""}</span>
          </div>
        ))
      )}
    </div>
  );

  const renderVariations = (parentId: string, forceNo = false): JSX.Element | null => {
    const t = analysisTree.current;
    const [mainId, ...others] = t.getNode(parentId)?.children ?? [];
    const main = mainId ? t.getNode(mainId) : undefined;
    if (!main?.san) return null;
    const no = Math.ceil(main.ply / 2);
    const rev = review?.plies[main.ply - 1];
    const onMain = rev && rev.fenAfter === main.fen;
    const bad = onMain && !["best", "great", "brilliant", "good"].includes(rev.classification);
    const btn = (id: string, label: string, dot?: string) => (
      <button
        type="button"
        onClick={() => {
          t.selectNode(id);
          bumpTree();
        }}
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-sm ${
          id === node.id ? "bg-amber-500 text-zinc-950 font-bold" : "text-zinc-200 hover:bg-zinc-800"
        }`}
      >
        {dot && <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />}
        {label}
      </button>
    );
    return (
      <span key={main.id}>
        {(main.ply % 2 === 1 || forceNo) && (
          <span className="text-zinc-500 text-sm">
            {no}
            {main.ply % 2 === 1 ? "." : "..."}{" "}
          </span>
        )}
        {btn(main.id, showSan(main.san), bad ? verdictOf(rev.classification).dot : undefined)}{" "}
        {others.map((id) => {
          const v = t.getNode(id);
          return v?.san ? (
            <span key={id} className="inline-block my-1 pl-2 border-l-2 border-sky-500/50">
              {btn(id, showSan(v.san))} {renderVariations(id)}
            </span>
          ) : null;
        })}
        {renderVariations(main.id, others.length > 0)}
      </span>
    );
  };

  const coachPanel = (suggestions: string[]) => (
    <CoachPanel
      messages={coachMessages}
      loading={coachLoading}
      suggestions={suggestions}
      onAsk={(q) => void ask(q)}
    />
  );

  const resumable = games.filter((g) => g.inProgress && g.mode === "bot" && g.bot).slice(0, 1);
  const boardScreen =
    screen === "bot_match" || screen === "multiplayer_match" || screen === "analysis";

  const goTo = (s: ScreenMode) => {
    if (window.location.search) window.history.replaceState({}, "", window.location.pathname);
    if (s === "analysis" && !review) resetCoach();
    setScreen(s);
  };

  const NAV: Array<{ id: ScreenMode; label: string; icon: typeof Play }> = [
    { id: "home", label: "Jouer", icon: Swords },
    { id: "analysis", label: "Analyser", icon: FlaskConical },
    { id: "games", label: "Mes parties", icon: History },
    { id: "chesscom_scanner", label: "Diagnostic", icon: Radar },
  ];

  const rematch = room && room.yourColor !== "spectator"
    ? { mine: room.rematchVotes[room.yourColor], theirs: room.rematchVotes[opposite(room.yourColor)] }
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0d10] text-zinc-100">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pgn,.txt"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void importPgnFile(file);
          e.target.value = "";
        }}
      />
      {shownProfile && <ProfileModal {...shownProfile} onClose={() => setShownProfile(null)} />}

      <header className="h-14 border-b border-white/10 bg-zinc-950/90 backdrop-blur px-3 lg:px-6 flex items-center gap-2 sticky top-0 z-20">
        <button type="button" onClick={() => goTo("home")} className="flex items-center gap-2 mr-2">
          <span className="w-8 h-8 rounded-lg bg-amber-500 text-zinc-950 flex items-center justify-center">
            <ChessKnight className="w-5 h-5" />
          </span>
          <span className="hidden lg:inline font-extrabold text-white">GambitLab</span>
        </button>
        <nav className="flex gap-1">
          {NAV.map(({ id, label, icon: Icon }) => {
            const active =
              screen === id || (id === "home" && (screen === "bot_match" || screen === "multiplayer_match"));
            return (
              <button
                key={id}
                type="button"
                title={label}
                onClick={() => goTo(id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition ${
                  active ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" /> <span className="hidden md:inline">{label}</span>
              </button>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {!health && (
            <span className="flex items-center gap-1.5 text-xs text-red-300">
              <WifiOff className="w-4 h-4" /> <span className="hidden sm:inline">Hors-ligne</span>
            </span>
          )}
          <Btn
            kind="ghost"
            className="!p-2"
            title={settings.muted ? "Activer les sons" : "Couper les sons"}
            onClick={() => update({ muted: !settings.muted })}
          >
            {settings.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Btn>
          <Btn kind="ghost" className="!p-2" title="Paramètres" onClick={() => goTo("settings")}>
            <SettingsIcon className="w-4 h-4" />
          </Btn>
          <button type="button" title="Mon profil" onClick={() => goTo("profile")}>
            <Avatar avatar={settings.avatar} color={settings.avatarColor} size="w-8 h-8" />
          </button>
        </div>
      </header>

      {screen === "home" && (
        <main className="max-w-5xl w-full mx-auto px-4 py-8 space-y-6">
          <UpdateBanner />
          <h1 className="text-2xl font-bold text-white">Bonjour {myName}, on joue ?</h1>

          {resumable.map((g) => (
            <div key={g.id} className="space-y-2">
              <h2 className="text-sm text-amber-300 font-semibold">Partie en cours</h2>
              <GameRow game={g} onReview={(x) => void openReview(x.pgn, x)} onResume={resumeGame} />
            </div>
          ))}

          <div className="grid md:grid-cols-2 gap-5">
            <Card className="space-y-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <Bot className="w-5 h-5 text-amber-400" /> Contre un bot
              </h2>
              <label className="block">
                <span className="flex justify-between text-sm text-zinc-300 mb-1">
                  Force <strong className="text-amber-400">{settings.botElo} Elo</strong>
                </span>
                <input
                  type="range"
                  min={400}
                  max={3000}
                  step={100}
                  value={settings.botElo}
                  onChange={(e) => update({ botElo: Number(e.target.value) })}
                  className="w-full accent-amber-500"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-300">Style de jeu</span>
                <select
                  className={INPUT}
                  value={settings.botPlaystyle}
                  onChange={(e) => update({ botPlaystyle: e.target.value as BotPlaystyle })}
                >
                  {Object.values(BOT_PLAYSTYLE_CATALOG).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <span className="block text-xs text-zinc-500">
                  {BOT_PLAYSTYLE_CATALOG[settings.botPlaystyle].tagline}
                </span>
              </label>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-300">Cadence</span>
                <select
                  className={INPUT}
                  value={settings.botTimeIdx}
                  onChange={(e) => update({ botTimeIdx: Number(e.target.value) })}
                >
                  {TIME_PRESETS.map((t, i) => (
                    <option key={t.label} value={i}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-3 gap-2">
                <Btn onClick={() => startMatch("white")}>
                  <SideDot side="white" /> Blancs
                </Btn>
                <Btn kind="primary" onClick={() => startMatch("random")}>
                  <Play className="w-4 h-4" /> Jouer
                </Btn>
                <Btn onClick={() => startMatch("black")}>
                  <SideDot side="black" /> Noirs
                </Btn>
              </div>
            </Card>

            <Card className="space-y-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <Users className="w-5 h-5 text-emerald-400" /> Avec un ami
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {TIME_PRESETS.slice(1).map((t, i) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => update({ mpTimeIdx: i + 1 })}
                    className={`py-2.5 rounded-xl text-sm border ${
                      settings.mpTimeIdx === i + 1
                        ? "bg-emerald-500/15 border-emerald-500 text-emerald-300 font-semibold"
                        : "bg-zinc-950 border-zinc-800 text-zinc-400"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <Btn kind="primary" className="w-full" onClick={createRoom}>
                Créer une salle
              </Btn>
              <div className="flex gap-2">
                <input
                  className={`${INPUT} uppercase`}
                  placeholder="Code reçu (GL-4821)"
                  value={roomCodeInput}
                  onChange={(e) => setRoomCodeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") joinRoom(roomCodeInput);
                  }}
                />
                <Btn onClick={() => joinRoom(roomCodeInput)}>Rejoindre</Btn>
              </div>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-white">Dernières parties</h2>
            <div className="flex gap-2">
              <Btn onClick={() => fileInputRef.current?.click()}>
                <FileUp className="w-4 h-4" /> Ouvrir un .pgn
              </Btn>
              {games.length > 0 && <Btn onClick={() => goTo("games")}>Tout voir ({games.length})</Btn>}
            </div>
          </div>
          {games.length === 0 ? (
            <p className="text-sm text-zinc-400">
              Tes parties apparaîtront ici. Tu peux aussi lier ton compte Chess.com depuis ton profil.
            </p>
          ) : (
            <div className="space-y-2">
              {games
                .filter((g) => !resumable.includes(g))
                .slice(0, 4)
                .map((g) => (
                  <GameRow
                    key={g.id}
                    game={g}
                    onReview={(x) => void openReview(x.pgn, x)}
                    onResume={resumeGame}
                  />
                ))}
            </div>
          )}
        </main>
      )}

      {screen === "games" && (
        <GamesScreen
          games={games}
          onReview={(g) => void openReview(g.pgn, g)}
          onResume={resumeGame}
          onDelete={(g) => {
            if (window.confirm("Supprimer cette partie ?")) setGames(deleteGameRecord(g.id));
          }}
        />
      )}

      {screen === "chesscom_scanner" && (
        <ChessComScannerView
          serverUrl={serverUrl}
          initialUsername={settings.chesscom?.username}
          onOpenGameReview={(pgn) => void openReview(pgn, games.find((g) => g.pgn === pgn))}
          onPracticeBlunder={practiceBlunder}
        />
      )}

      {screen === "profile" && (
        <ProfileScreen settings={settings} update={update} games={games} onSync={syncChessCom} />
      )}

      {screen === "settings" && (
        <SettingsScreen
          settings={settings}
          update={update}
          timePresets={TIME_PRESETS.map((t) => t.label)}
          serverUrl={serverUrl}
          byokApiKey={byokApiKey}
          setByokApiKey={setByokApiKey}
          onGamesChanged={setGames}
        />
      )}

      {boardScreen && (
        <main className="flex-1 w-full max-w-[1400px] mx-auto p-3 lg:p-5 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-5">
          <div className="flex flex-col gap-2 items-center shrink-0 max-w-full">
            <div className="board-col">{renderPlayer(opposite(orientation))}</div>
            <div className="flex items-center gap-2.5">
              {(screen === "analysis" || (screen === "bot_match" && settings.showEvalInMatch)) && (
                <EvalBar {...barEval} orientation={orientation} />
              )}
              <Board2D
                key={String(settings.coordinates)}
                fen={boardFen}
                turnColor={previewing && matched ? matched.mover : status.turn}
                movableColor={movableColor}
                orientation={orientation}
                dests={dests}
                lastMove={lastMove}
                isCheck={status.isCheck && !previewing}
                theme={settings.boardTheme}
                coordinates={settings.coordinates}
                showDests={settings.showDests}
                highlightLastMove={settings.highlightLastMove}
                animationMs={settings.animationMs}
                autoQueen={settings.autoQueen}
                autoShapes={shapes}
                onMove={onBoardMove}
              />
            </div>
            <div className="board-col">{renderPlayer(orientation)}</div>
          </div>

          <aside className="w-full lg:w-[420px] space-y-3">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="truncate text-zinc-400">
                {opening ? opening.name : "Position de départ"}
              </span>
              <Btn
                kind="ghost"
                title="Retourner l'échiquier"
                onClick={() => setOrientation(opposite)}
              >
                <FlipVertical2 className="w-4 h-4" />
              </Btn>
            </div>

            {screen === "bot_match" && match && (
              <>
                {matchEnd ? (
                  <Card className="space-y-3 !border-amber-500/40">
                    <p className="font-bold text-amber-300">{matchEnd}</p>
                    <p className="text-sm text-zinc-400">Partie enregistrée dans « Mes parties ».</p>
                    <div className="grid grid-cols-2 gap-2">
                      <Btn
                        kind="primary"
                        onClick={() =>
                          void openReview(
                            matchTree.current.toPgn(),
                            games.find((g) => g.id === match.id),
                          )
                        }
                      >
                        Voir le bilan
                      </Btn>
                      <Btn onClick={() => startMatch(opposite(match.humanColor))}>
                        <RotateCcw className="w-4 h-4" /> Revanche
                      </Btn>
                    </div>
                  </Card>
                ) : (
                  <Card className="!p-4 space-y-3">
                    {botError && <p className="text-sm text-red-300">{botError}</p>}
                    <div className="grid grid-cols-2 gap-2">
                      <Btn
                        disabled={status.turn !== match.humanColor}
                        onClick={() => void showHint(hintStage === 0 ? 1 : 2)}
                      >
                        <Lightbulb className="w-4 h-4 text-amber-400" />
                        {hintStage === 0 ? "Un indice" : "La solution"}
                      </Btn>
                      <Btn disabled={matchTree.current.current.ply === 0} onClick={takeBack}>
                        <Undo2 className="w-4 h-4" /> Reprendre
                      </Btn>
                    </div>
                    {hintText && <p className="text-sm text-amber-200">{hintText}</p>}
                    <Btn
                      kind="danger"
                      className="w-full"
                      onClick={() => {
                        if (settings.confirmResign && !window.confirm("Abandonner la partie ?")) return;
                        endMatch(match, "Abandon", "loss");
                        soundEngine.playGameEnd(false);
                      }}
                    >
                      <Flag className="w-4 h-4" /> Abandonner
                    </Btn>
                  </Card>
                )}
                <Card className="!p-4 space-y-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                    <MessageCircle className="w-4 h-4 text-amber-400" /> Demander au coach
                  </h3>
                  {coachPanel(["Quel est mon plan ?", "Pourquoi ce coup du bot ?", "Suis-je en danger ?"])}
                </Card>
                {moveList("Joue ton premier coup !")}
              </>
            )}

            {screen === "multiplayer_match" && (
              <Card className="!p-4 space-y-3">
                {wsError && <p className="text-sm text-red-300">{wsError}</p>}
                {!room ? (
                  <p className="text-sm text-zinc-400">{wsError ? "" : "Connexion à la salle..."}</p>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-zinc-400">Code de la salle</span>
                      <strong className="font-mono text-emerald-400 select-all">{room.roomCode}</strong>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {(["code", "link"] as const).map((k) => (
                        <Btn key={k} onClick={() => void copy(k)}>
                          {copied === k ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                          {copied === k ? "Copié !" : k === "code" ? "Copier le code" : "Copier le lien"}
                        </Btn>
                      ))}
                    </div>
                    <p className="text-xs text-zinc-500">
                      Clique sur l'avatar d'un joueur pour voir son profil.
                    </p>
                    {moveList(room.status === "waiting" ? "En attente de ton ami..." : "Les Blancs commencent !")}
                    {room.status === "active" && rematch && (
                      <Btn
                        kind="danger"
                        className="w-full"
                        onClick={() => {
                          if (settings.confirmResign && !window.confirm("Abandonner la partie ?")) return;
                          sendWs({ type: "resign", roomCode: room.roomCode });
                        }}
                      >
                        <Flag className="w-4 h-4" /> Abandonner
                      </Btn>
                    )}
                    {room.status === "finished" && (
                      <div className="space-y-3 pt-2 border-t border-white/10">
                        <p className="font-bold text-amber-300">
                          {room.winner === "draw" || !room.winner
                            ? "Match nul"
                            : `Victoire des ${sideLabel(room.winner)}`}{" "}
                          ({END_REASON[room.reason ?? ""] ?? "fin"})
                        </p>
                        {rematch && (
                          <Btn
                            kind="primary"
                            className="w-full"
                            disabled={rematch.mine}
                            onClick={() => sendWs({ type: "rematch", roomCode: room.roomCode })}
                          >
                            {rematch.mine
                              ? "En attente de l'adversaire (1/2)"
                              : rematch.theirs
                                ? "Accepter la revanche"
                                : "Proposer une revanche"}
                          </Btn>
                        )}
                        <Btn
                          className="w-full"
                          onClick={() => {
                            const g = games.find((x) => x.id === `mp_${room.gameId}`);
                            void openReview(g?.pgn ?? room.movesSan.join(" "), g);
                          }}
                        >
                          Voir le bilan
                        </Btn>
                      </div>
                    )}
                  </>
                )}
              </Card>
            )}

            {screen === "analysis" && (
              <ReviewPanel
                review={review}
                loading={reviewLoading}
                error={reviewError}
                hasMoves={analysisTree.current.root.children.length > 0 || notice !== null}
                currentPly={node.ply}
                matched={matched}
                freeText={
                  notice && node.ply === 0
                    ? notice
                    : node.uci
                      ? `${describeMove(path[path.length - 2]?.fen ?? tree.root.fen, node.uci)}. Évaluation : ${evalInWords(barEval.evalCpWhite, barEval.mateWhite)}.`
                      : "Avance avec les flèches pour découvrir les coups."
                }
                previewing={previewing}
                onTogglePreview={() => setPreviewing((v) => !v)}
                onPlayBest={playBest}
                onImport={() => fileInputRef.current?.click()}
                onRunReview={() => void openReview(analysisTree.current.toPgn())}
                onNav={nav}
                onSelectPly={goToPly}
                onNextMistake={nextMistake}
                movesView={
                  <div className="space-y-3">
                    <div className="max-h-56 overflow-y-auto rounded-xl bg-zinc-950 border border-zinc-800 p-2.5 leading-relaxed">
                      {renderVariations(analysisTree.current.root.id)}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Btn onClick={() => startMatch(status.turn, { fen })}>
                        <Swords className="w-4 h-4" /> Jouer d'ici
                      </Btn>
                      <Btn
                        onClick={() => {
                          analysisTree.current = new GameTree();
                          lastEval.current = EVEN;
                          setReview(null);
                          setNotice(null);
                          setReviewError(null);
                          setReviewLoading(false);
                          bumpTree();
                        }}
                      >
                        <RotateCcw className="w-4 h-4" /> Recommencer
                      </Btn>
                    </div>
                  </div>
                }
                coachView={coachPanel(
                  matched
                    ? ["Pourquoi ce verdict ?", "Quel était le bon plan ?", "Que retenir de ce coup ?"]
                    : ["Quel est le plan ici ?", "Qui est mieux et pourquoi ?"],
                )}
                engineView={
                  <div className="space-y-2">
                    {(liveHere?.lines ?? []).map((l) => (
                      <div key={l.multipv} className="rounded-xl bg-zinc-950 border border-zinc-800 p-2.5">
                        <div className="text-sm text-zinc-100">{describeMove(fen, l.bestUci)}</div>
                        <div className="text-xs text-zinc-500 truncate">
                          {evalInWords(l.evalCpWhite, l.mateWhite)} · {l.pvSan.map(showSan).join(" ")}
                        </div>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input
                        className={INPUT}
                        placeholder="Coller un PGN"
                        value={pgnInput}
                        onChange={(e) => setPgnInput(e.target.value)}
                      />
                      <Btn onClick={() => pgnInput.trim() && void openReview(pgnInput)}>Analyser</Btn>
                    </div>
                  </div>
                }
              />
            )}
          </aside>
        </main>
      )}
    </div>
  );
}
