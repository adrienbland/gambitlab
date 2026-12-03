import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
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
  Sparkles,
  BarChart3,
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
  isOlderVersion,
} from "@gambitlab/protocol";
import { Board2D, type BoardArrowShape } from "./components/Board2D";
import { ChessComScannerView } from "./components/ChessComScannerView";
import { CoachPanel, type CoachMessage } from "./components/CoachPanel";
import { GameOver } from "./components/GameOver";
import { EvalBar } from "./components/EvalBar";
import { GameRow, GamesScreen } from "./components/GamesScreen";
import { MatchOptions, clockLabel, isValidFen } from "./components/MatchOptions";
import { MiniBoard } from "./components/MiniBoard";
import { PlayerBar } from "./components/PlayerBar";
import { ProfileModal } from "./components/ProfileModal";
import { ProfileScreen } from "./components/ProfileScreen";
import { ReviewPanel, verdictOf } from "./components/ReviewPanel";
import { UpdateBanner } from "./components/UpdateBanner";
import { UpdateRequired } from "./components/UpdateRequired";
import { MyModes, newMode, SaveMode, type CustomMode } from "./components/CustomModes";
import { hasUnread, loadSeenVersion, markSeen, RELEASES, unreadReleases, WhatsNew } from "./components/WhatsNew";
import { SettingsScreen } from "./components/SettingsScreen";
import { Avatar, Btn, Card, ChessKnight, INPUT, SideDot, Toggle } from "./components/ui";
import { soundEngine } from "./audio/sounds";
import { APP_VERSION, apiFetch, clientHeaders, clientId } from "./bridge/identity";
import { channel } from "./bridge/channel";
import { copyTextUniversal } from "./bridge/clipboard";
import { resolveDefaultServerUrl, resolveWsUrl } from "./bridge/platform";
import {
  fetchBotMove,
  fetchChessComProfile,
  fetchEngineAnalysis,
  fetchFullGameReview,
} from "./bridge/engine";
import { linkSync, loadSync, parseCode, syncNow } from "./bridge/sync";
import {
  computeStats,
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

const END_REASON: Record<string, string> = {
  checkmate: "échec et mat",
  stalemate: "pat",
  timeout: "temps écoulé",
  resign: "abandon",
  insufficient: "matériel insuffisant",
  repetition: "nulle par répétition",
  fifty_moves: "nulle, règle des 50 coups",
};

interface BotClocks {
  whiteMs: number | null;
  blackMs: number | null;
  syncedAt: number;
}

interface BotMatch {
  id: string;
  startedAt: number;
  humanColor: Side;
  elo: number;
  playstyle: BotPlaystyle;
  minutes: number;
  increment: number;
  hints: boolean;
  takeback: boolean;
  coach: boolean;
}

/** Final position of a saved game, parsed once per version of the game. */
const fenCache = new Map<string, string>();
function finalFen(g: SavedGameRecord): string {
  const key = `${g.id}:${g.pgn.length}`;
  let fen = fenCache.get(key);
  if (!fen) {
    const t = new GameTree();
    t.loadPgnMoves(g.pgn);
    fen = t.current.fen;
    fenCache.set(key, fen);
  }
  return fen;
}

interface BarEval {
  evalCpWhite: number;
  mateWhite: number | null;
  winPercentWhite: number;
}

const EVEN: BarEval = { evalCpWhite: 0, mateWhite: null, winPercentWhite: 50 };
const SCREEN_TITLE: Record<ScreenMode, string> = {
  home: "Jouer",
  games: "Mes parties",
  bot_match: "Contre un bot",
  multiplayer_match: "Avec un ami",
  analysis: "Analyse",
  chesscom_scanner: "Diagnostic",
  profile: "Profil",
  settings: "Paramètres",
};
const opposite = (c: Side): Side => (c === "white" ? "black" : "white");
const sideLabel = (c: Side) => (c === "white" ? "Blancs" : "Noirs");
const sansOf = (nodes: Array<{ san: string | null }>) =>
  nodes.map((n) => n.san).filter((s): s is string => Boolean(s));

/** Narrow touch layout: board edge to edge, actions under it. */
function usePhone(): boolean {
  const query = "(max-width: 640px)";
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setPhone(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return phone;
}

export function App() {
  const sessionId = useMemo(() => getTabSessionId(), []);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [screen, setScreen] = useState<ScreenMode>("home");
  /** How many screens back we can go; mirrors the browser history (mouse/Android back works too) */
  const [depth, setDepth] = useState(0);
  const screenRef = useRef<ScreenMode>("home");
  const depthRef = useRef(0);
  const hasMatch = useRef(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const show = useCallback((s: ScreenMode, d: number) => {
    screenRef.current = s;
    depthRef.current = d;
    setScreen(s);
    setDepth(d);
  }, []);
  const navigate = useCallback(
    (s: ScreenMode) => {
      if (s === screenRef.current) return;
      const d = depthRef.current + 1;
      window.history.pushState({ screen: s, depth: d }, "", window.location.pathname);
      show(s, d);
    },
    [show],
  );
  const goBack = () => (depthRef.current > 0 ? window.history.back() : navigate("home"));
  useEffect(() => {
    window.history.replaceState({ screen: "home", depth: 0 }, "", window.location.href);
    const onPop = (e: PopStateEvent) => {
      const st = e.state as { screen?: ScreenMode; depth?: number } | null;
      const s = st?.screen ?? "home";
      // A match that no longer exists cannot be shown again
      show(s === "bot_match" && !hasMatch.current ? "home" : s, st?.depth ?? 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [show]);
  // Every screen opens at its top
  useLayoutEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [screen]);
  const [orientation, setOrientation] = useState<Side>("white");
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  /** Counts local changes, to trigger a sync */
  const [dirty, setDirty] = useState(0);
  const update = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch, updatedAt: Date.now() };
      saveSettings(next);
      return next;
    });
    setDirty((n) => n + 1);
  }, []);
  const serverUrl = channel().test ? channel().url : (settings.serverUrl ?? resolveDefaultServerUrl());
  const [byokApiKey, setByokApiKey] = useState("");
  const [health, setHealth] = useState<ServerHealthStatus | null>(null);
  const [games, setGames] = useState<SavedGameRecord[]>(loadSavedGames);
  const [seenVersion, setSeenVersion] = useState<string | null>(() => {
    const seen = loadSeenVersion();
    // A brand new installation has nothing to catch up on
    if (!seen && !loadSettings().updatedAt && loadSavedGames().length === 0) {
      markSeen();
      return APP_VERSION;
    }
    return seen;
  });
  const [news, setNews] = useState<"unread" | "all" | null>(null);
  const newsShown = useRef(false);
  const upsertGame = useCallback((r: SavedGameRecord) => {
    setGames(saveGameRecords([r]));
    setDirty((n) => n + 1);
  }, []);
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
  const [matchResult, setMatchResult] = useState<PlayerResult | null>(null);
  /** The finished game whose window was closed */
  const [closedEnd, setClosedEnd] = useState<string | null>(null);
  const phone = usePhone();
  const [phonePanel, setPhonePanel] = useState<"none" | "coach" | "moves">("none");
  const [botClocks, setBotClocksState] = useState<BotClocks>({ whiteMs: null, blackMs: null, syncedAt: 0 });
  /** Same values, readable right away when the game is saved */
  const clocksRef = useRef<BotClocks>(botClocks);
  const setBotClocks = useCallback((next: BotClocks) => {
    clocksRef.current = next;
    setBotClocksState(next);
  }, []);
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
  /** What the coach's last answer points at, valid for one position */
  const [coachShapes, setCoachShapes] = useState<{ fen: string; shapes: BoardArrowShape[] } | null>(null);
  const coachEpoch = useRef(0);
  const resetCoach = useCallback(() => {
    coachEpoch.current++;
    setCoachMessages([]);
    setCoachShapes(null);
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

  // --------------------------------------------------------------------- Sync
  const runSync = useCallback(async () => {
    const r = await syncNow(serverUrl);
    setGames(r.games);
    setSettings(r.settings);
  }, [serverUrl]);

  useEffect(() => {
    // A link opened from another device's QR code
    const code = parseCode(window.location.hash.startsWith("#sync=") ? window.location.hash : "");
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    if (
      code &&
      loadSync()?.code !== code &&
      window.confirm(
        "Relier cet appareil ? Accepte seulement si ce code vient de TON autre appareil : tes parties et ton profil seront partagés avec lui.",
      )
    ) {
      linkSync(code);
    }
    const quiet = () => {
      if (loadSync() && document.visibilityState === "visible") void runSync().catch(() => {});
    };
    quiet();
    document.addEventListener("visibilitychange", quiet);
    return () => document.removeEventListener("visibilitychange", quiet);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runSync]);

  // Send local changes a few seconds after the last one
  useEffect(() => {
    if (dirty === 0 || !loadSync()) return;
    const id = setTimeout(() => void runSync().catch(() => {}), 6000);
    return () => clearTimeout(id);
  }, [dirty, runSync]);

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
          const tree = new GameTree(state.startFen);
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
        // Blocked, or app too old: keep the server's message, no reconnection
        if (e.code === 4403 || e.code === 4426) roomCodeRef.current = null;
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
    navigate("multiplayer_match");
    try {
      const ws = await ensureWs();
      ws.send(JSON.stringify({ sessionId, clientId: clientId(), appVersion: APP_VERSION, playerName: myName, profile: myProfile, ...payload }));
    } catch (err) {
      setWsError(err instanceof Error ? err.message : "Connexion impossible.");
    }
  };

  const createRoom = (modeName?: string) => {
    void openRoom({
      type: "create_room",
      initialSeconds: settings.mpMinutes * 60,
      incrementSeconds: settings.mpIncrement,
      preferredColor: settings.mpColor,
      startFen: settings.mpFen.trim() || undefined,
      modeName,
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
        : // The installed app's own address (tauri://localhost) means nothing to a friend
          `${serverUrl.replace(/\/$/, "")}/app/?room=${room.roomCode}`;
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
    const tree = new GameTree(room.startFen);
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
        clocks:
          m.minutes > 0 && clocksRef.current.whiteMs !== null && clocksRef.current.blackMs !== null
            ? {
                minutes: m.minutes,
                increment: m.increment,
                whiteMs: Math.round(clocksRef.current.whiteMs),
                blackMs: Math.round(clocksRef.current.blackMs),
              }
            : undefined,
        openingName: detectOpening(sansOf(t.getMainlineNodes()))?.name,
        pgn: t.toPgn(),
      });
    },
    [myName, upsertGame],
  );

  const endMatch = useCallback(
    (m: BotMatch, label: string, result: PlayerResult) => {
      setMatchEnd(label);
      setMatchResult(result);
      turnStartedAt.current = null;
      saveMatch(m, { label, result });
    },
    [saveMatch],
  );

  /** Shared by human and bot moves: clocks, sound, end of game, save. */
  const afterMatchMove = useCallback(
    (m: BotMatch, mover: Side, played: { isCapture?: boolean; isCastle?: boolean }) => {
      if (m.minutes > 0) {
        const now = performance.now();
        const elapsed = turnStartedAt.current !== null ? now - turnStartedAt.current : 0;
        turnStartedAt.current = now;
        const key = mover === "white" ? "whiteMs" : "blackMs";
        const prev = clocksRef.current;
        const left = prev[key];
        if (left !== null) {
          setBotClocks({ ...prev, [key]: Math.max(0, left - elapsed + m.increment * 1000), syncedAt: Date.now() });
        }
      }
      const st = matchTree.current.getStatus();
      playMoveSound(st.isCheckmate, st.isCheck, played.isCapture, played.isCastle);
      if (st.isCheckmate) {
        endMatch(m, `Échec et mat, victoire des ${sideLabel(mover)}`, mover === m.humanColor ? "win" : "loss");
      } else if (st.isGameOver) {
        endMatch(
          m,
          st.isStalemate
            ? "Pat"
            : st.isThreefoldRepetition
              ? "Nulle par répétition"
              : st.isFiftyMoves
                ? "Nulle, règle des 50 coups"
                : "Matériel insuffisant",
          "draw",
        );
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
      // A resumed game keeps the time each side had after the last move
      minutes: saved ? (saved.clocks?.minutes ?? 0) : settings.botMinutes,
      increment: saved ? (saved.clocks?.increment ?? 0) : settings.botIncrement,
      hints: settings.botHints,
      takeback: settings.botTakeback,
      coach: settings.botCoach,
    };
    hasMatch.current = true;
    matchTree.current = new GameTree(opts.fen ?? (settings.botFen.trim() || INITIAL_FEN));
    if (saved) matchTree.current.loadPgnMoves(saved.pgn);
    const ms = m.minutes * 60_000 || null;
    const resumedClocks = saved?.clocks && matchTree.current.root.children.length > 0;
    // Clocks start after the first move, or right away when a game is resumed
    turnStartedAt.current = resumedClocks ? performance.now() : null;
    setBotClocks(
      resumedClocks
        ? { whiteMs: saved.clocks!.whiteMs, blackMs: saved.clocks!.blackMs, syncedAt: now }
        : { whiteMs: ms, blackMs: ms, syncedAt: now },
    );
    setMatch(m);
    setOrientation(humanColor);
    setMatchEnd(null);
    setPhonePanel("none");
    setBotError(null);
    setBotBubble(null);
    lastEval.current = EVEN;
    resetCoach();
    navigate("bot_match");
    bumpTree();
  };

  const resumeGame = (g: SavedGameRecord) => {
    if (match?.id === g.id && !matchEnd) {
      setOrientation(match.humanColor);
      navigate("bot_match"); // still in memory: clocks intact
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
      navigate("analysis");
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
    [serverUrl, bumpTree, resetCoach, upsertGame, navigate],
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
    navigate("analysis");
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
    // Your colour even during the opponent's turn: a move then becomes a premove
    screen === "bot_match"
      ? !match || matchEnd
        ? "none"
        : match.humanColor
      : screen === "multiplayer_match"
        ? room?.status === "active" && (room.yourColor === "white" || room.yourColor === "black")
          ? room.yourColor
          : "none"
        : previewing
          ? "none"
          : "both";

  const boardFen = previewing && matched ? matched.fenBefore : fen;
  const shapes = useMemo((): BoardArrowShape[] => {
    if (coachShapes && coachShapes.fen === boardFen) return coachShapes.shapes;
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
  }, [screen, previewing, matched, liveHere, review, settings.showEngineArrows, node.ply, hintStage, coachShapes, boardFen]);

  const lastMove = useMemo(
    (): [string, string] | undefined =>
      node.uci && !previewing ? [node.uci.slice(0, 2), node.uci.slice(2, 4)] : undefined,
    [node.uci, previewing],
  );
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
      if (settings.coachArrows && epoch === coachEpoch.current) {
        const move = (uci: string, brush: BoardArrowShape["brush"]): BoardArrowShape => ({
          orig: uci.slice(0, 2),
          dest: uci.slice(2, 4),
          brush,
        });
        const best = matched?.bestUci ?? top?.bestUci;
        const answerUci = top?.pvUci[1];
        const arrows = [
          ...(matched && matched.uci !== matched.bestUci ? [move(matched.uci, "red")] : []),
          ...(best ? [move(best, "green")] : []),
          ...(answerUci && planText.length > 1 ? [move(answerUci, "blue")] : []),
        ];
        const used = new Set(arrows.flatMap((a) => [a.orig, a.dest]));
        const cited = [...new Set(answer.match(/\b[a-h][1-8]\b/g) ?? [])].filter((sq) => !used.has(sq)).slice(0, 4);
        setCoachShapes({ fen: coachFen, shapes: [...arrows, ...cited.map((orig) => ({ orig, brush: "yellow" as const }))] });
        // A reviewed move is discussed on the position before it
        if (matched) setPreviewing(true);
      }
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
          baseClockMs={room.clocks.initialSeconds === 0 ? null : side === "white" ? room.clocks.whiteMs : room.clocks.blackMs}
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
    <div className="max-h-52 overflow-y-auto overscroll-contain rounded-xl bg-zinc-950 border border-zinc-800 p-2 text-sm">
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
      legend={coachShapes !== null}
      onAsk={(q) => void ask(q)}
    />
  );

  const resumable = games.filter((g) => g.inProgress && g.mode === "bot" && g.bot).slice(0, 1);
  const recentGames = games.filter((g) => !resumable.includes(g)).slice(0, 6);
  const stats = useMemo(() => computeStats(games), [games]);
  const boardScreen =
    screen === "bot_match" || screen === "multiplayer_match" || screen === "analysis";

  const goTo = (s: ScreenMode) => {
    if (s === "analysis" && !review) resetCoach();
    navigate(s);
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

  // ------------------------------------------------------------- End of game
  const endKey =
    screen === "bot_match" && match && matchEnd
      ? match.id
      : screen === "multiplayer_match" && room?.status === "finished"
        ? room.gameId
        : null;
  const endDetails = [
    `${Math.ceil(sans.length / 2)} coup${sans.length > 2 ? "s" : ""}`,
    ...(opening ? [opening.name] : []),
  ];
  const gameOver =
    !endKey || closedEnd === endKey
      ? null
      : screen === "bot_match" && match
        ? {
            result: matchResult,
            reason: matchEnd!,
            details: endDetails,
            onAnalyze: () =>
              void openReview(matchTree.current.toPgn(), games.find((g) => g.id === match.id)),
            onNew: () => navigate("home"),
            onClose: () => setClosedEnd(endKey),
            rematch: { label: "Revanche", run: () => startMatch(opposite(match.humanColor)) },
          }
        : room
          ? {
              result:
                room.yourColor === "spectator"
                  ? null
                  : room.winner === "draw" || !room.winner
                    ? ("draw" as const)
                    : room.winner === room.yourColor
                      ? ("win" as const)
                      : ("loss" as const),
              reason:
                room.reason === "resign" && room.winner && room.winner !== "draw"
                  ? `${room.players[opposite(room.winner)] ?? sideLabel(opposite(room.winner))} a abandonné`
                  : `${room.winner && room.winner !== "draw" ? `Victoire des ${sideLabel(room.winner)}, ` : ""}${END_REASON[room.reason ?? ""] ?? "fin"}`,
              details: endDetails,
              onAnalyze: () => {
                const g = games.find((x) => x.id === `mp_${room.gameId}`);
                void openReview(g?.pgn ?? room.movesSan.join(" "), g);
              },
              onNew: () => navigate("home"),
              onClose: () => setClosedEnd(endKey),
              rematch: rematch
                ? {
                    label: rematch.mine
                      ? "En attente de l'adversaire"
                      : rematch.theirs
                        ? "Accepter la revanche"
                        : "Proposer une revanche",
                    disabled: rematch.mine,
                    notice: rematch.theirs && !rematch.mine ? "Ton adversaire veut une revanche !" : undefined,
                    run: () => sendWs({ type: "rematch", roomCode: room.roomCode }),
                  }
                : undefined,
            }
          : null;

  const updateRequired = health && isOlderVersion(APP_VERSION, health.version) ? health.version : null;

  // ------------------------------------------------------------- Custom modes
  const saveMode = (kind: CustomMode["kind"], name: string) =>
    update({ customModes: [...settings.customModes, newMode(kind, name, settings)] });
  const [launching, setLaunching] = useState<CustomMode | null>(null);
  /** Applies the mode's rules, then starts once the settings hold them */
  const launchMode = (m: CustomMode) => {
    update({
      ...m.rules,
      customModes: settings.customModes.map((x) => (x.id === m.id ? { ...x, uses: x.uses + 1 } : x)),
    });
    setLaunching(m);
  };
  useEffect(() => {
    if (!launching) return;
    setLaunching(null);
    if (launching.kind === "bot") startMatch(settings.botColor);
    else createRoom(launching.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [launching]);
  const unread = hasUnread(seenVersion);
  // Once per launch, on the home screen only: never in the middle of a game
  useEffect(() => {
    if (screen !== "home" || updateRequired || newsShown.current || !unread) return;
    newsShown.current = true;
    if (unreadReleases(seenVersion).length > 0) setNews("unread");
  }, [screen, updateRequired, unread, seenVersion]);
  const closeNews = () => {
    setNews(null);
    markSeen();
    setSeenVersion(APP_VERSION);
  };

  return (
    <div
      className={`app-shell flex flex-col text-zinc-100 ${settings.pieceSet === "net" ? "pieces-net" : ""} ${phone ? "is-phone" : ""}`}
    >
      {updateRequired && <UpdateRequired serverVersion={updateRequired} serverUrl={serverUrl} />}
      {news && !updateRequired && (
        <WhatsNew
          title={news === "unread" ? "Quoi de neuf ?" : "Toutes les versions"}
          releases={news === "unread" ? unreadReleases(seenVersion) : RELEASES}
          onClose={closeNews}
        />
      )}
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

      <header className="app-header border-b border-white/10 bg-zinc-950/80 px-3 lg:px-6 flex items-center gap-2 shrink-0 z-20">
        {screen !== "home" && (
          <button
            type="button"
            onClick={goBack}
            title={depth > 0 ? "Revenir à l'écran précédent" : "Revenir à l'accueil"}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-sm text-zinc-200 bg-zinc-800 hover:bg-zinc-700 transition"
          >
            <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Retour</span>
          </button>
        )}
        <button type="button" onClick={() => goTo("home")} className={`${screen === "home" ? "flex" : "hidden sm:flex"} items-center gap-2 sm:mr-2`}>
          <span className="w-8 h-8 rounded-lg bg-amber-500 text-zinc-950 flex items-center justify-center">
            <ChessKnight className="w-5 h-5" />
          </span>
          <span className="hidden lg:inline font-extrabold text-white">GambitLab</span>
        </button>
        <nav className="hidden sm:flex gap-1">
          {NAV.map(({ id, label, icon: Icon }) => {
            const active =
              screen === id || (id === "home" && (screen === "bot_match" || screen === "multiplayer_match"));
            return (
              <button
                key={id}
                type="button"
                title={label}
                onClick={() => goTo(id)}
                className={`flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-xl text-sm transition ${
                  active ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" /> <span className="hidden md:inline">{label}</span>
              </button>
            );
          })}
        </nav>
        {phone && screen !== "home" && (
          <span className="font-display text-lg truncate">{SCREEN_TITLE[screen]}</span>
        )}
        <div className="ml-auto flex items-center gap-2">
          {channel().test && (
            <span className="text-xs font-bold px-2 py-1 rounded-lg bg-violet-600 text-white">TEST</span>
          )}
          {!health && (
            <span className="flex items-center gap-1.5 text-xs text-red-300">
              <WifiOff className="w-4 h-4" /> <span className="hidden sm:inline">Hors-ligne</span>
            </span>
          )}
          <Btn
            kind="ghost"
            className="!p-2 !hidden sm:!flex"
            title={settings.muted ? "Activer les sons" : "Couper les sons"}
            onClick={() => update({ muted: !settings.muted })}
          >
            {settings.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Btn>
          <Btn kind="ghost" className="!p-2 relative" title="Nouveautés" onClick={() => setNews(unread ? "unread" : "all")}>
            <Sparkles className="w-4 h-4" />
            {unread && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400" />}
          </Btn>
          <Btn kind="ghost" className="!p-2" title="Paramètres" onClick={() => goTo("settings")}>
            <SettingsIcon className="w-4 h-4" />
          </Btn>
          <button type="button" title="Mon profil" onClick={() => goTo("profile")}>
            <Avatar avatar={settings.avatar} color={settings.avatarColor} size="w-8 h-8" />
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="app-scroll flex-1 min-h-0">
      {screen === "home" && (
        <main className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 lg:py-8 space-y-6">
          <UpdateBanner serverUrl={serverUrl} />
          <section className="home-hero rounded-3xl border border-white/10 p-4 sm:p-6 lg:p-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <button type="button" title="Mon profil" onClick={() => goTo("profile")}>
              <Avatar avatar={settings.avatar} color={settings.avatarColor} size="w-14 h-14 sm:w-16 sm:h-16" />
            </button>
            <div className="flex-1 min-w-[10rem]">
              <h1 className="font-display text-3xl lg:text-4xl text-white">Bonjour {myName}</h1>
              <p className="text-zinc-400 mt-1">
                {stats.games === 0
                  ? "Ta première partie t'attend."
                  : `${stats.wins} victoire${stats.wins > 1 ? "s" : ""} en ${stats.games} partie${stats.games > 1 ? "s" : ""}.`}
              </p>
            </div>
            <div className="flex gap-3">
              {(
                [
                  ["Réussite", stats.games ? `${Math.round(((stats.wins + stats.draws / 2) / stats.games) * 100)} %` : "–"],
                  ["Parties", String(games.length)],
                  ...(settings.chesscom?.ratings.rapid
                    ? ([["Rapide Chess.com", String(settings.chesscom.ratings.rapid)]] as const)
                    : []),
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-black/70 border border-white/10 px-4 py-3 text-center">
                  <div className="font-display text-2xl text-white">{value}</div>
                  <div className="text-xs text-zinc-400">{label}</div>
                </div>
              ))}
            </div>
          </section>

          {resumable.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => resumeGame(g)}
              className="w-full text-left rounded-3xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/15 transition p-4 flex items-center gap-4"
            >
              <span className="w-24 shrink-0">
                <MiniBoard fen={finalFen(g)} theme={settings.boardTheme} flipped={g.playerColor === "black"} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-xl text-white">Reprendre ta partie</span>
                <span className="block text-sm text-zinc-300 truncate">
                  {g.whiteName} contre {g.blackName}
                </span>
                {g.openingName && <span className="block text-sm text-zinc-400 truncate">{g.openingName}</span>}
              </span>
              <Play className="w-6 h-6 text-amber-400 ml-auto shrink-0" />
            </button>
          ))}

          <MyModes modes={settings.customModes} onLaunch={launchMode} onChange={(customModes) => update({ customModes })} />

          <div className="grid lg:grid-cols-2 gap-5 items-start">
            <Card className="space-y-4">
              <h2 className="flex items-center gap-2 font-display text-2xl text-white">
                <Bot className="w-6 h-6 text-amber-400" /> Contre un bot
              </h2>
              <label className="block">
                <span className="flex justify-between text-sm text-zinc-300 mb-1">
                  Force <strong className="text-amber-400">{settings.botElo} Elo</strong>
                </span>
                <input
                  type="range"
                  min={400}
                  max={3000}
                  step={50}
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
              <MatchOptions
                value={{
                  minutes: settings.botMinutes,
                  increment: settings.botIncrement,
                  color: settings.botColor,
                  fen: settings.botFen,
                }}
                onChange={(p) =>
                  update({
                    ...(p.minutes !== undefined && { botMinutes: p.minutes }),
                    ...(p.increment !== undefined && { botIncrement: p.increment }),
                    ...(p.color !== undefined && { botColor: p.color }),
                    ...(p.fen !== undefined && { botFen: p.fen }),
                  })
                }
                extra={
                  <>
                    <Toggle label="Indices autorisés" value={settings.botHints} onChange={(v) => update({ botHints: v })} />
                    <Toggle label="Reprise de coup" value={settings.botTakeback} onChange={(v) => update({ botTakeback: v })} />
                    <Toggle label="Coach disponible" value={settings.botCoach} onChange={(v) => update({ botCoach: v })} />
                    <Toggle label="Barre d'évaluation" value={settings.showEvalInMatch} onChange={(v) => update({ showEvalInMatch: v })} />
                    <label className="block text-sm text-zinc-100 space-y-1 py-2">
                      <span className="block">Vitesse du bot</span>
                      <select className={INPUT} value={settings.botDelayMs} onChange={(e) => update({ botDelayMs: Number(e.target.value) })}>
                        <option value={0}>Immédiate</option>
                        <option value={700}>Naturelle</option>
                        <option value={1600}>Posée</option>
                      </select>
                    </label>
                  </>
                }
              />
              <Btn
                kind="primary"
                className="w-full !py-3.5 !text-base"
                disabled={!isValidFen(settings.botFen)}
                onClick={() => startMatch(settings.botColor)}
              >
                <Play className="w-5 h-5" /> Jouer
              </Btn>
              <SaveMode onSave={(name) => saveMode("bot", name)} />
            </Card>

            <Card className="space-y-4">
              <h2 className="flex items-center gap-2 font-display text-2xl text-white">
                <Users className="w-6 h-6 text-emerald-400" /> Avec un ami
              </h2>
              <MatchOptions
                value={{
                  minutes: settings.mpMinutes,
                  increment: settings.mpIncrement,
                  color: settings.mpColor,
                  fen: settings.mpFen,
                }}
                onChange={(p) =>
                  update({
                    ...(p.minutes !== undefined && { mpMinutes: p.minutes }),
                    ...(p.increment !== undefined && { mpIncrement: p.increment }),
                    ...(p.color !== undefined && { mpColor: p.color }),
                    ...(p.fen !== undefined && { mpFen: p.fen }),
                  })
                }
              />
              <Btn
                kind="primary"
                className="w-full !py-3.5 !text-base"
                disabled={!isValidFen(settings.mpFen)}
                onClick={() => createRoom()}
              >
                Créer une salle
              </Btn>
              <SaveMode onSave={(name) => saveMode("multiplayer", name)} />
              <div className="flex gap-2 pt-3 border-t border-white/10">
                <input
                  className={`${INPUT} uppercase`}
                  placeholder="Code reçu (4821)"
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

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <h2 className="font-display text-2xl text-white">Dernières parties</h2>
            <div className="flex gap-2">
              <Btn onClick={() => fileInputRef.current?.click()}>
                <FileUp className="w-4 h-4" /> Ouvrir un .pgn
              </Btn>
              {games.length > 0 && <Btn onClick={() => goTo("games")}>Tout voir ({games.length})</Btn>}
            </div>
          </div>
          {recentGames.length === 0 ? (
            <div className="grid sm:grid-cols-3 gap-4">
              {(
                [
                  ["Importe tes parties", "Lie ton pseudo Chess.com depuis ton profil.", () => goTo("profile")],
                  ["Analyse une position", "Déplace les pièces librement sur l'échiquier.", () => goTo("analysis")],
                  ["Trouve tes faiblesses", "Lance un diagnostic sur tes dernières parties.", () => goTo("chesscom_scanner")],
                ] as const
              ).map(([title, text, run]) => (
                <button
                  key={title}
                  type="button"
                  onClick={run}
                  className="text-left rounded-2xl border border-white/10 bg-zinc-900/60 hover:border-amber-500/50 transition p-5"
                >
                  <span className="block font-display text-lg text-white">{title}</span>
                  <span className="block text-sm text-zinc-400 mt-1">{text}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {recentGames.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  title="Analyser cette partie"
                  onClick={() => void openReview(g.pgn, g)}
                  className="text-left rounded-2xl border border-white/10 bg-zinc-900/60 hover:border-amber-500/50 transition p-2.5"
                >
                  <MiniBoard fen={finalFen(g)} theme={settings.boardTheme} flipped={g.playerColor === "black"} />
                  <span className="block mt-2 text-sm font-semibold text-zinc-100 truncate">
                    {g.playerColor === "black" ? g.whiteName : g.blackName}
                  </span>
                  <span
                    className={`block text-xs truncate ${
                      g.playerResult === "win"
                        ? "text-emerald-400"
                        : g.playerResult === "loss"
                          ? "text-red-300"
                          : "text-zinc-400"
                    }`}
                  >
                    {g.playerResult ? { win: "Victoire", loss: "Défaite", draw: "Nulle" }[g.playerResult] : g.resultLabel}
                  </span>
                  <span className="block text-xs text-zinc-500 truncate">{g.playedAt}</span>
                </button>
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
            if (window.confirm("Supprimer cette partie ?")) {
              setGames(deleteGameRecord(g.id));
              setDirty((n) => n + 1);
            }
          }}
        />
      )}

      {screen === "chesscom_scanner" && (
        <ChessComScannerView
          serverUrl={serverUrl}
          initialUsername={settings.chesscom?.username}
          onOpenGameReview={(pgn) => void openReview(pgn, games.find((g) => g.pgn === pgn))}
          onPracticeBlunder={practiceBlunder}
          boardTheme={settings.boardTheme}
        />
      )}

      {screen === "profile" && (
        <ProfileScreen
          settings={settings}
          update={update}
          games={games}
          onSync={syncChessCom}
          serverUrl={serverUrl}
          onDeviceSync={runSync}
        />
      )}

      {screen === "settings" && (
        <SettingsScreen
          settings={settings}
          update={update}
          serverUrl={serverUrl}
          byokApiKey={byokApiKey}
          setByokApiKey={setByokApiKey}
          onGamesChanged={(g) => {
            setGames(g);
            setDirty((n) => n + 1);
          }}
        />
      )}

      {boardScreen && (
        <main className="board-main flex-1 w-full max-w-[1720px] mx-auto p-3 lg:p-5 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-5">
          <div className="flex flex-col gap-2 items-center shrink-0 max-w-full">
            <div className="board-col">{renderPlayer(opposite(orientation))}</div>
            <div className="board-row relative flex items-center gap-2.5">
              {(screen === "analysis" || (screen === "bot_match" && settings.showEvalInMatch)) && (
                <EvalBar {...barEval} orientation={orientation} horizontal={phone} />
              )}
              {gameOver && <GameOver {...gameOver} />}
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
                premoves={settings.premoves && (screen === "bot_match" || screen === "multiplayer_match")}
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
                  phone ? (
                    <div className="phone-actions grid grid-flow-col auto-cols-fr gap-1.5">
                      {match.hints && (
                        <PhoneAction
                          icon={Lightbulb}
                          label={hintStage === 0 ? "Indice" : "Solution"}
                          disabled={status.turn !== match.humanColor}
                          onClick={() => void showHint(hintStage === 0 ? 1 : 2)}
                        />
                      )}
                      {match.takeback && (
                        <PhoneAction icon={Undo2} label="Reprendre" disabled={node.ply === 0} onClick={takeBack} />
                      )}
                      {match.coach && (
                        <PhoneAction
                          icon={MessageCircle}
                          label="Coach"
                          active={phonePanel === "coach"}
                          onClick={() => setPhonePanel((p) => (p === "coach" ? "none" : "coach"))}
                        />
                      )}
                      <PhoneAction
                        icon={BarChart3}
                        label="Éval"
                        active={settings.showEvalInMatch}
                        onClick={() => update({ showEvalInMatch: !settings.showEvalInMatch })}
                      />
                      <PhoneAction
                        icon={History}
                        label="Coups"
                        active={phonePanel === "moves"}
                        onClick={() => setPhonePanel((p) => (p === "moves" ? "none" : "moves"))}
                      />
                      <PhoneAction
                        icon={Flag}
                        label="Abandon"
                        onClick={() => {
                          if (settings.confirmResign && !window.confirm("Abandonner la partie ?")) return;
                          endMatch(match, "Abandon", "loss");
                          soundEngine.playGameEnd(false);
                        }}
                      />
                    </div>
                  ) : (
                  <Card className="!p-4 space-y-3">
                    {botError && <p className="text-sm text-red-300">{botError}</p>}
                    <div className={match.hints && match.takeback ? "grid grid-cols-2 gap-2" : "grid gap-2"}>
                      {match.hints && <Btn
                        disabled={status.turn !== match.humanColor}
                        onClick={() => void showHint(hintStage === 0 ? 1 : 2)}
                      >
                        <Lightbulb className="w-4 h-4 text-amber-400" />
                        {hintStage === 0 ? "Un indice" : "La solution"}
                      </Btn>}
                      {match.takeback && <Btn disabled={matchTree.current.current.ply === 0} onClick={takeBack}>
                        <Undo2 className="w-4 h-4" /> Reprendre
                      </Btn>}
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
                    <Toggle
                      label="Barre d'évaluation"
                      value={settings.showEvalInMatch}
                      onChange={(v) => update({ showEvalInMatch: v })}
                    />
                  </Card>
                  )
                )}
                {phone && (botError || hintText) && (
                  <p className="text-sm text-amber-200 px-1">{botError ?? hintText}</p>
                )}
                {match.coach && (!phone || phonePanel === "coach") && <Card className="!p-4 space-y-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                    <MessageCircle className="w-4 h-4 text-amber-400" /> Demander au coach
                  </h3>
                  {coachPanel(["Quel est mon plan ?", "Pourquoi ce coup du bot ?", "Suis-je en danger ?"])}
                </Card>}
                {(!phone || phonePanel === "moves") && moveList("Joue ton premier coup !")}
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
                    {room.modeName && (
                      <p className="text-sm text-zinc-300">
                        Mode <strong className="text-white">{room.modeName}</strong>
                      </p>
                    )}
                    <p className="text-sm text-zinc-300">
                      {clockLabel(room.clocks.initialSeconds / 60, room.clocks.incrementSeconds)}
                      {room.startFen ? ", position personnalisée" : ""}
                    </p>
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
                    <div className="max-h-56 overflow-y-auto overscroll-contain rounded-xl bg-zinc-950 border border-zinc-800 p-2.5 leading-relaxed">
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
      {phone && !(screen === "bot_match" || screen === "multiplayer_match") && (
        <nav className="phone-nav shrink-0 grid grid-cols-4 border-t border-white/10 bg-zinc-950/95">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              aria-current={screen === id}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] ${
                screen === id ? "text-amber-400 font-semibold" : "text-zinc-400"
              }`}
            >
              <Icon className="w-5 h-5" /> {label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}


function PhoneAction({
  icon: Icon,
  label,
  onClick,
  disabled,
  active,
}: {
  icon: typeof Play;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={active}
      onClick={onClick}
      className={`flex flex-col items-center gap-1 rounded-2xl py-2.5 text-xs disabled:opacity-35 ${
        active ? "bg-amber-500 text-zinc-950 font-bold" : "bg-zinc-800 text-zinc-200"
      }`}
    >
      <Icon className="w-5 h-5" /> {label}
    </button>
  );
}
