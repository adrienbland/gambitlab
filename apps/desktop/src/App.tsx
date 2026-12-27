import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Bot,
  Check,
  Copy,
  Navigation,
  FileUp,
  Flag,
  FlaskConical,
  FlipVertical2,
  History,
  Lightbulb,
  MessageCircle,
  Play,
  Radar,
  Target,
  RotateCcw,
  Loader2,
  Swords,
  Undo2,
  Users,
  Sparkles,
  X,
  BarChart3,
  WifiOff,
} from "lucide-react";
import {
  describeMove,
  cpToWinPercent,
  classifyWinPercentDrop,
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
  botRemark,
  profileInsights,
  explainReview,
  VARIANTS,
  variantOfPgn,
  type Variant,
} from "@gambitlab/chess-core";
import { askCoach } from "@gambitlab/ai-coach";
import {
  BOT_MIN_PLIES,
  BOT_PLAYSTYLE_CATALOG,
  levelOf,
  type BotInvite,
  type BotPlaystyle,
  type BotMoveResponse,
  type CriticalBlunderPuzzle,
  type EngineAnalyzeResponse,
  type GameReviewResponse,
  type PlayerProfile,
  type ProfileInsights,
  type PuzzleStats,
  type StorySummary,
  type SharedGame,
  type RoomStatePayload,
  type ServerHealthStatus,
  type ServerWsEvent,
  isOlderVersion,
  type RoomPreview,
} from "@gambitlab/protocol";
import { Board2D, type BoardArrowShape } from "./components/Board2D";
import { ChessComScannerView } from "./components/ChessComScannerView";
import { CoachPanel, type CoachMessage } from "./components/CoachPanel";
import { GameOver } from "./components/GameOver";
import { EvalBar } from "./components/EvalBar";
import { GameRow, GamesScreen, NameAvatar, OpponentAvatar, opponentOf, playedWhen, showOpenings } from "./components/GamesScreen";
import { CourseOfGame } from "./components/CourseOfGame";
import { TodayStrip } from "./components/lessons/TodayPanel";
import { MatchOptions, clockLabel, isValidFen } from "./components/MatchOptions";
import { MiniBoard } from "./components/MiniBoard";
import { PlayerBar } from "./components/PlayerBar";
import { PlayerPage } from "./components/PlayerPage";
import { TitleAura, TitlePicker } from "./components/titles/Titles";
import { NewTitlePopup } from "./components/titles/NewTitle";
import { MustRename } from "./components/PseudoEditor";
import { ContextMenuHost, menuProps } from "./components/ContextMenu";
import { ReferencePanel } from "./components/ReferencePanel";
import { MODE_LABEL, StoryScreen, accuracyBonusOf, recordBotLevelResult, settleAccuracyBonus, type StoryBotLevel } from "./components/story";
import { trackPiece } from "./components/story/progress";
import { getTrainingLevel } from "./components/story";
import { Portrait } from "./components/story/portraits";
import { BotPortrait } from "./components/bots/BotPortrait";
import { BotPicker } from "./components/bots/BotPicker";
import { botLabel, personaOf } from "./components/bots/personas";
import { BotFace } from "./components/bots/BotFace";
import { BotsScreen, type BotsView } from "./components/bots/BotsScreen";
import { AfterGame, type AfterGameState } from "./components/bots/AfterGame";
import { answerBot, eloOfRef, refOf, teachBot, type MadeRef } from "./bridge/bots";
import { useKeyboardLights, type LitGame } from "./bridge/lights";
import { LessonsScreen, type LessonsView } from "./components/lessons/LessonsScreen";
import { TrainingScreen } from "./components/TrainingScreen";
import { TutorialGuides } from "./components/tutorial/TutorialGuides";
import { PuzzlesScreen } from "./components/puzzles/PuzzlesScreen";
import { fetchPuzzleStats } from "./bridge/puzzles";
import { AvatarMenu } from "./components/AvatarMenu";
import { ProfileScreen } from "./components/ProfileScreen";
import { ReviewPanel, verdictOf } from "./components/ReviewPanel";
import { UpdateBanner } from "./components/UpdateBanner";
import { UpdateRequired } from "./components/UpdateRequired";
import { finishWebLogin, loadAccount, refreshAccount, type Account } from "./bridge/account";
import { LoginPrompt, shouldPromptLogin } from "./components/AccountCard";
import { FriendsPanel } from "./components/FriendsPanel";
import { InviteToasts } from "./components/InviteToasts";
import { authed } from "./bridge/account";
import { dismissInvite, fetchFriendProfile, ping, sendInvite, type Activity, type SocialFriend, type SocialState } from "./bridge/social";
import { appInBackground, askNotifyPermission, notify, showUnread } from "./bridge/notify";
import { isDesktop } from "./bridge/native";
import { ModeIdeas, MyModes, newMode, presetMode, SaveMode, type CustomMode } from "./components/CustomModes";
import { resolveStartFen } from "./components/modePresets";
import { DrillPanel, type DrillRow, type DrillStatus } from "./components/DrillPanel";
import { EnginePanel } from "./components/EnginePanel";
import { RoomChat } from "./components/RoomChat";
import { rememberTour, shouldOfferTour, Tour, TourOffer, type TourStep } from "./components/tutorial/Tour";
import { GameSummary, playedLevel } from "./components/GameSummary";
import { cacheReview, cachedReview } from "./bridge/reviewCache";
import { hasUnread, loadSeenVersion, markSeen, RELEASES, unreadReleases, WhatsNew } from "./components/WhatsNew";
import { SettingsScreen } from "./components/SettingsScreen";
import { Avatar, Btn, Card, INPUT, SideDot, Slider, Toggle } from "./components/ui";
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
import { setServerUrl } from "./bridge/serverUrl";
import { accountSyncNow, fetchReview, pushReview, syncReviews } from "./bridge/accountSync";
import {
  computeStats,
  deleteGameRecord,
  getTabSessionId,
  loadDeleted,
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
  | "game_summary"
  | "chesscom_scanner"
  | "profile"
  | "player"
  | "training"
  | "bots"
  | "puzzles"
  | "lessons"
  | "story"
  | "help"
  | "settings";

/** A friend's game as a record to show (never saved: its id marks it as someone else's) */
const sharedToRecord = (friendId: string, g: SharedGame): SavedGameRecord => ({
  ...g,
  id: `f_${friendId}_${g.id}`,
  bot: g.bot ? { elo: g.bot.elo, playstyle: g.bot.playstyle as BotPlaystyle, look: g.bot.look } : undefined,
});

const END_REASON: Record<string, string> = {
  checkmate: "échec et mat",
  stalemate: "pat",
  timeout: "temps écoulé",
  resign: "abandon",
  insufficient: "matériel insuffisant",
  repetition: "nulle par répétition",
  fifty_moves: "nulle, règle des 50 coups",
  variant: "but de la variante atteint",
};
const VARIANT_END: Record<string, string> = { kingofthehill: "roi au centre", "3check": "troisième échec", horde: "horde éliminée" };
const endReason = (reason: string | null | undefined, variant?: string) =>
  reason === "variant" && variant ? VARIANT_END[variant] ?? END_REASON.variant : END_REASON[reason ?? ""];

interface BotClocks {
  whiteMs: number | null;
  blackMs: number | null;
  syncedAt: number;
}

interface BotMatch {
  /** Guided tour: scripted bot, no account, never saved */
  demo?: boolean;
  id: string;
  startedAt: number;
  humanColor: Side;
  elo: number;
  playstyle: BotPlaystyle;
  /** A bot made by a player */
  made?: MadeRef;
  /** False: for fun, that bot keeps nothing of the game */
  counts?: false;
  minutes: number;
  increment: number;
  hints: boolean;
  takeback: boolean;
  coach: boolean;
  /** A level of the story mode (Entraînement › Histoire) */
  story?: StoryBotLevel;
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
/** Guided tour: the bot's answers, by move number (the first legal one is played) */
const DEMO_REPLIES: string[][] = [
  ["e7e5", "d7d5", "g8f6"],
  ["b8c6", "g8f6", "d7d6"],
  ["d8h4", "f8c5", "g8f6"],
  ["f8c5", "g8f6", "d7d6"],
  ["g8f6", "d7d6", "a7a6"],
];
const SCREEN_TITLE: Record<ScreenMode, string> = {
  home: "Jouer",
  games: "Mes parties",
  bot_match: "Contre un bot",
  multiplayer_match: "Avec un ami",
  analysis: "Analyse",
  game_summary: "Résumé de partie",
  chesscom_scanner: "Diagnostic",
  profile: "Profil",
  player: "Profil du joueur",
  training: "Entraînement",
  bots: "Mes bots",
  puzzles: "Problèmes",
  lessons: "Cours",
  story: "Histoire",
  help: "Aide",
  settings: "Paramètres",
};
/** "rnbqkbnr/pppppppp/8/8/...": eight ranks of pieces, the rest may be missing */
const looksLikeFen = (text: string) => /^\s*([pnbrqkPNBRQK1-8]+\/){7}[pnbrqkPNBRQK1-8]+(\s|$)/.test(text);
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
  const summaryRecordRef = useRef<SavedGameRecord | null>(null);
  const show = useCallback((s: ScreenMode, d: number) => {
    screenRef.current = s;
    depthRef.current = d;
    setScreen(s);
    setDepth(d);
  }, []);
  /** Screen left by the last navigation: "Retour" from an analysis depends on it */
  const prevScreen = useRef<ScreenMode>("home");
  const navigate = useCallback(
    (s: ScreenMode, root = false) => {
      if (s === screenRef.current && !root) return;
      prevScreen.current = screenRef.current;
      // The top tabs are starting points: "Retour" never walks back through them
      const d = root ? 0 : depthRef.current + 1;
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
  // Lists come back where they were left (home, games, diagnostic); other screens open at their top
  const scrollMemo = useRef<Record<string, number>>({});
  const KEEP_SCROLL: ScreenMode[] = ["home", "games", "chesscom_scanner", "game_summary"];
  /** One position per screen, and per game for summaries */
  const scrollKey = useRef("home");
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    scrollKey.current = screen === "game_summary" ? `game_summary:${summaryRecordRef.current?.id ?? ""}` : screen;
    el.scrollTo(0, KEEP_SCROLL.includes(screen) ? (scrollMemo.current[scrollKey.current] ?? 0) : 0);
    const onScroll = () => {
      scrollMemo.current[scrollKey.current] = el.scrollTop;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
  const serverUrlRef = useRef(serverUrl);
  /** Bumped after each account sync, to look for newly earned titles */
  const [titleCheck, setTitleCheck] = useState(0);
  /** Targeted exercises: the theme the puzzles open on */
  const [puzzleTheme, setPuzzleTheme] = useState<string | null>(null);
  /** Cours opened straight on a course, a lesson or the review of the day */
  const [lessonsStart, setLessonsStart] = useState<LessonsView | null>(null);
  const [botsStart, setBotsStart] = useState<BotsView | null>(null);
  serverUrlRef.current = serverUrl;
  /** Story games with an accuracy bonus: what Stockfish measured once the game was won */
  const [storyAccuracy, setStoryAccuracy] = useState<{
    id: string;
    min: number;
    value: number | null;
    pending: boolean;
    fallback?: boolean;
  } | null>(null);
  setServerUrl(serverUrl);
  const [byokApiKey, setByokApiKey] = useState("");
  /** Optional account (sign-in through GitHub...) */
  const [account, setAccount] = useState<Account | null>(() => loadAccount()?.account ?? null);
  useEffect(() => {
    if (!account) return;
    const t = setInterval(() => document.visibilityState === "visible" && setTitleCheck((n) => n + 1), 120_000);
    return () => clearInterval(t);
  }, [account?.id]);

  // Bots and creating rooms need an account: ask, then carry on with what was asked
  const accountRef = useRef<Account | null>(account);
  accountRef.current = account;
  const [accountGate, setAccountGate] = useState<{ reason: string; then: () => void } | null>(null);
  /** The opponent chosen in the workshop; signed out, it is out of reach */
  const myBot = account ? (settings.botMade ?? null) : null;
  const needAccount = (reason: string, then: () => void) => setAccountGate({ reason, then });
  /** Message for the account card, e.g. a provider already linked elsewhere */
  const [accountNotice, setAccountNotice] = useState<string | null>(null);
  useEffect(() => {
    // Website version, back from the browser sign-in: finish it and show the profile
    if (window.location.hash.startsWith("#auth=")) {
      void finishWebLogin(serverUrl).then(
        (a) => {
          if (a) {
            setAccount(a);
            setEditProfile(true);
            navigate("profile"); // through the app's navigation, so "Retour" works
          }
        },
        (err) => {
          setAccountNotice(err instanceof Error ? err.message : String(err));
          setEditProfile(true);
          navigate("profile");
        },
      );
    } else {
      void refreshAccount(serverUrl).then(setAccount);
    }
  }, [serverUrl]);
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
  /** Closing the "Reprendre ta partie" card is a resignation: the game ends as a loss. */
  const forfeit = (g: SavedGameRecord): SavedGameRecord => ({
    ...g,
    inProgress: false,
    resumeHidden: true,
    resultLabel: "Abandon",
    playerResult: "loss",
    updatedAt: Date.now(),
  });
  // Games closed that way before 0.7.9 stayed "En cours": finish them as resigned
  useEffect(() => {
    const stale = games.filter((g) => g.inProgress && g.resumeHidden);
    if (stale.length) for (const g of stale) upsertGame(forfeit(g));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [games]);
  /** The player page on screen: a friend's (from the server), an opponent's or the player's own */
  const [playerPage, setPlayerPage] = useState<{
    name: string;
    tag?: string;
    profile: PlayerProfile;
    insights?: ProfileInsights | null;
    puzzles?: PuzzleStats | null;
    story?: StorySummary | null;
    games?: SavedGameRecord[];
    gamesNote?: string;
    own?: boolean;
  } | null>(null);
  const myName = account?.name || settings.name.trim() || "Joueur";
  const myInsights = useMemo(() => profileInsights(games), [games]);
  const myProfile = useMemo(
    () => ({ ...toPublicProfile(settings, games, account?.photo), ...(account?.title ? { title: account.title } : {}) }),
    [settings, games, account?.photo, account?.title],
  );
  const [titlesOpen, setTitlesOpen] = useState(false);
  /** Opens a player page; "Retour" comes back to where it was opened from */
  const showPlayer = (page: NonNullable<typeof playerPage>) => {
    setPlayerPage(page);
    navigate("player");
  };
  /** The player's own page (screen "profile"): what friends see, and "Modifier" to change it */
  const [editProfile, setEditProfile] = useState(false);
  const [myPuzzles, setMyPuzzles] = useState<PuzzleStats | null>(null);
  const showMyPage = (edit = false) => {
    setEditProfile(edit);
    navigate("profile");
    // Puzzle figures come from the server (signed in only)
    if (accountRef.current)
      void fetchPuzzleStats(serverUrl).then((p) => setMyPuzzles(p.solved + p.failed > 0 ? p : null), () => {});
  };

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
  /** For the guided tour, which reads it outside React's render */
  const hintStageRef = useRef(hintStage);
  hintStageRef.current = hintStage;
  const [hintText, setHintText] = useState<string | null>(null);

  // Analysis
  const [review, setReview] = useState<GameReviewResponse | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [live, setLive] = useState<EngineAnalyzeResponse | null>(null);
  /** Replaying a lost position from the diagnostic (exercise mode of the analysis screen) */
  const [drill, setDrill] = useState<{
    list: CriticalBlunderPuzzle[];
    index: number;
    status: DrillStatus;
    hint: 0 | 1 | 2;
    tries: number;
    message: string | null;
    shapes: BoardArrowShape[];
    line: string[];
    /** The move played in the real game, and what it gave */
    gameUci: string | null;
    gameEval: string | null;
    rows: DrillRow[];
    /** Verdict mark over the piece on the board */
    badge: { square: string; kind: string } | null;
    /** Stockfish's line from the position (UCI), to replay on the board */
    pv: string[];
  } | null>(null);
  /** Step of that line shown on the board (0 = the exercise itself) */
  const [drillStep, setDrillStep] = useState(0);
  const [pgnInput, setPgnInput] = useState("");
  /** Tab the settings open on: the help button opens the Tuto */
  const [settingsTab, setSettingsTab] = useState("Échiquier");
  /** Analyser tab: choose what to analyse before the board */
  const [analysisHome, setAnalysisHome] = useState(false);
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
  /** Rules of the room whose code is being typed, before joining it */
  const [roomPreview, setRoomPreview] = useState<RoomPreview | { error: string } | null>(null);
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
      // Games already there, or deleted by the player: never brought back
      const known = new Set([...loadSavedGames().map((g) => g.id), ...Object.keys(loadDeleted())]);
      const all = p.recentGames.map(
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
            rated: g.rated,
            pgn: g.pgn,
          }),
        );
      // Games imported before the server sent "rated": fill it in
      const saved = new Map(loadSavedGames().map((g) => [g.id, g]));
      const patched = all.flatMap((g) => {
        const old = saved.get(g.id);
        return old && old.rated === undefined && g.rated !== undefined ? [{ ...old, rated: g.rated }] : [];
      });
      const fresh = all.filter((g) => !known.has(g.id));
      if (fresh.length + patched.length > 0) setGames(saveGameRecords([...patched, ...fresh]));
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
    // The save kept with the account, then the device link (both can be on)
    const acc = accountRef.current;
    if (acc) {
      const r = await accountSyncNow(serverUrl, acc.id);
      setGames(r.games);
      setSettings(r.settings);
      // The save is on the server: new titles may be earned
      setTitleCheck((n) => n + 1);
      // Analyses in the background; new ones refresh the levels shown in Mes parties
      void syncReviews(serverUrl)
        .then((n) => n > 0 && setGames((g) => [...g]))
        .catch(() => {});
    }
    if (loadSync()) {
      const r = await syncNow(serverUrl);
      setGames(r.games);
      setSettings(r.settings);
    }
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
      if ((loadSync() || accountRef.current) && document.visibilityState === "visible") void runSync().catch(() => {});
    };
    quiet();
    document.addEventListener("visibilitychange", quiet);
    return () => document.removeEventListener("visibilitychange", quiet);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runSync]);

  // Signed in (here or on another device): bring back the account's save right away
  useEffect(() => {
    if (account) void runSync().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account?.id]);

  // Story stars and finished lessons go to the account save too
  useEffect(() => {
    const bump = () => setDirty((n) => n + 1);
    window.addEventListener("gambitlab:training", bump);
    return () => window.removeEventListener("gambitlab:training", bump);
  }, []);

  // Send local changes a few seconds after the last one
  useEffect(() => {
    if (dirty === 0 || (!loadSync() && !accountRef.current)) return;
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
          const tree = new GameTree(state.startFen, state.variant);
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
            resultLabel: finished ? (endReason(state.reason, state.variant) ?? "Terminée") : "Non terminée",
            playerResult: result,
            playerColor: state.yourColor,
            inProgress: !finished,
            openingName: detectOpening(state.movesSan)?.name,
            accuracy: known?.accuracy,
            opponentAvatar:
              state.yourColor === "white" || state.yourColor === "black"
                ? (() => {
                    const p = state.profiles?.[state.yourColor === "white" ? "black" : "white"];
                    return p ? { avatar: p.avatar, color: p.color, photo: p.photo ?? null } : known?.opponentAvatar;
                  })()
                : known?.opponentAvatar,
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
    JSON.stringify({ type: "join_room", sessionId, clientId: clientId(), appVersion: APP_VERSION, roomCode, playerName: myName, profile: myProfile, ...(accountRef.current ? { authToken: loadAccount()?.token } : {}) });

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
    if (!accountRef.current) {
      needAccount("Créer une salle demande un compte. Sans compte, tu peux rejoindre la salle d'un ami avec son code.", () => createRoom(modeName));
      return;
    }
    void openRoom({
      type: "create_room",
      initialSeconds: settings.mpMinutes * 60,
      incrementSeconds: settings.mpIncrement,
      preferredColor: settings.mpColor,
      ...(settings.mpVariant && settings.mpVariant !== "standard"
        ? { variant: settings.mpVariant }
        : { startFen: resolveStartFen(settings.mpFen) || undefined }),
      modeName,
      authToken: loadAccount()?.token,
    });
  };
  useEffect(() => {
    const code = roomCodeInput.trim().toUpperCase().replace(/^GL-?/, "");
    if (!/^\d{4}$/.test(code)) {
      setRoomPreview(null);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      apiFetch(`${serverUrl.replace(/\/$/, "")}/api/rooms/${code}`, { signal: controller.signal })
        .then(async (res) => setRoomPreview((await res.json()) as RoomPreview | { error: string }))
        .catch(() => {});
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [roomCodeInput, serverUrl]);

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
    const tree = new GameTree(room.startFen, room.variant);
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
  // ------------------------------------------------- Looking back during a game (bot or online)
  const inMatch = screen === "bot_match" || screen === "multiplayer_match";
  /** Ply shown on the board while the game goes on (null: the live position) */
  const [peekPly, setPeekPly] = useState<number | null>(null);
  const liveNodes = inMatch ? tree.getMainlineNodes() : [];
  const livePly = liveNodes.length;
  const peek = inMatch && peekPly !== null && peekPly < livePly ? peekPly : null;
  const peekFen = peek === null ? null : peek === 0 ? tree.root.fen : liveNodes[peek - 1]!.fen;
  const peekUci = peek ? liveNodes[peek - 1]!.uci : undefined;
  const peekTo = (ply: number | null) => setPeekPly(ply === null || ply >= livePly ? null : Math.max(0, ply));
  useEffect(() => setPeekPly(null), [screen, room?.roomCode, match?.id]);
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

  useEffect(() => {
    setPreviewing(false);
  }, [fen, screen]);

  // During a bot match, only evaluate when it is the human's turn: the bar then moves once per
  // full exchange instead of bouncing between the two half-moves.
  const shouldEvaluate =
    (screen === "analysis" && !drill && analysisTree.current.variant === "standard") ||
    (screen === "bot_match" && match !== null && !matchEnd && status.turn === match.humanColor);

  /** Last evaluation shown during a bot game, to spot a sudden swing */
  const lastMatchWin = useRef<number | null>(null);
  useEffect(() => {
    setHintStage(0);
    setHintText(null);
    if (!shouldEvaluate) return;
    const controller = new AbortController();
    const inMatch = screen === "bot_match";
    void (async () => {
      let res = await fetchEngineAnalysis(serverUrl, fen, sans, 13, 3, controller.signal);
      if (inMatch) {
        // A big swing is checked deeper before the bar moves, unless it comes from a capture or a check
        const top = res.lines[0];
        const win = top ? (top.mateWhite != null ? (top.mateWhite > 0 ? 100 : 0) : cpToWinPercent(top.evalCpWhite)) : 50;
        const last = lastMatchWin.current;
        const node = matchTree.current.current;
        const forced = Boolean(node.san && /[x+#]/.test(node.san));
        if (last != null && Math.abs(win - last) >= 20 && !forced) {
          res = await fetchEngineAnalysis(serverUrl, fen, sans, 17, 3, controller.signal).catch(() => res);
        }
        const t2 = res.lines[0];
        lastMatchWin.current = t2 ? (t2.mateWhite != null ? (t2.mateWhite > 0 ? 100 : 0) : cpToWinPercent(t2.evalCpWhite)) : last;
      }
      setLive(res);
    })().catch(() => {});
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldEvaluate, screen, serverUrl, fen]);

  const liveHere = live && live.fen === fen ? live : null;
  useEffect(() => {
    if (!(review || drill || reviewLoading)) return;
    // Opened from the Analyser choices: "Retour" comes back to them
    if (analysisHome) prevScreen.current = "analysis";
    setAnalysisHome(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [review, drill, reviewLoading]);

  // ---------------------------------------------------------- Variations
  /** Evaluations already seen, to judge each move of a variation from the one before it */
  /** Engine line under the mouse, drawn on the board */
  const [engineShapes, setEngineShapes] = useState<BoardArrowShape[] | null>(null);
  /** The other side's best moves if it could play now: its threats */
  const [threat, setThreat] = useState<EngineAnalyzeResponse | null>(null);
  const threatFen = (() => {
    const f = fen.split(" ");
    f[1] = f[1] === "w" ? "b" : "w";
    f[3] = "-";
    return f.join(" ");
  })();
  useEffect(() => {
    setEngineShapes(null);
    if (screen !== "analysis" || drill || status.isCheck) return;
    const controller = new AbortController();
    // After the main analysis: one engine at a time
    const t = window.setTimeout(() => {
      fetchEngineAnalysis(serverUrl, threatFen, [], 11, 3, controller.signal)
        .then(setThreat)
        .catch(() => {});
    }, 600);
    return () => {
      window.clearTimeout(t);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, screen, drill, serverUrl]);
  const evalSeen = useRef(new Map<string, { cp: number; mate: number | null }>());
  useEffect(() => {
    const top = live?.lines[0];
    if (live && top) evalSeen.current.set(live.fen, { cp: top.evalCpWhite, mate: top.mateWhite });
  }, [live]);
  const mainIds = new Set(tree.getMainlineNodes().map((n) => n.id));
  /** On a move the game did not have: the player is exploring */
  const inVariant = screen === "analysis" && !drill && node.ply > 0 && analysisTree.current.root.children.length > 0 && !mainIds.has(node.id);
  const variantKind = (() => {
    if (!inVariant || !node.uci) return null;
    const before = evalSeen.current.get(path[path.length - 2]?.fen ?? tree.root.fen);
    const after = liveHere?.lines[0];
    if (!before || !after) return null;
    const mover = (path[path.length - 2]?.fen ?? tree.root.fen).split(" ")[1] === "b" ? -1 : 1;
    const clampCp = (cp: number) => Math.max(-1500, Math.min(1500, cp));
    const cpLoss = Math.max(0, (clampCp(before.cp) - clampCp(after.evalCpWhite)) * mover);
    return classifyWinPercentDrop(cpToWinPercent(before.cp * mover), cpToWinPercent(after.evalCpWhite * mover), cpLoss);
  })();
  const backToGame = () => {
    // Up to where the variation left the game
    const t = analysisTree.current;
    while (t.current.parentId && !mainIds.has(t.current.id)) t.goBack();
    bumpTree();
  };

  const barEval = useMemo((): BarEval => {
    let next: BarEval | null = null;
    if (status.isCheckmate) {
      const whiteWon = status.turn === "black";
      next = { evalCpWhite: whiteWon ? 10000 : -10000, mateWhite: 0, winPercentWhite: whiteWon ? 100 : 0 };
    } else if (status.isGameOver) next = EVEN;
    else if (matched) next = matched;
    else if (liveHere) next = liveHere;
    // Bot games: a gentler curve, so that winning a pawn does not fill three quarters of the bar
    if (next && screen === "bot_match" && settings.calmBar !== false && next.mateWhite == null) {
      const cp = Math.max(-1500, Math.min(1500, next.evalCpWhite));
      next = { ...next, winPercentWhite: 50 + 50 * (2 / (1 + Math.exp(-0.0019 * cp)) - 1) };
    }
    // No fresh number yet: keep the previous one instead of jumping back to 0
    if (next) lastEval.current = next;
    return next ?? lastEval.current;
  }, [status, matched, liveHere, screen, settings.calmBar]);

  // ---------------------------------------------------------------- Bot match
  const saveMatch = useCallback(
    (m: BotMatch, end?: { label: string; result: PlayerResult }) => {
      const t = matchTree.current;
      if (m.demo || t.root.children.length === 0) return;
      const bot = m.made ? `${m.made.name} (niveau ${m.made.level})` : `${m.story?.opponentName ?? personaOf(m.playstyle).name} (${m.elo})`;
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
        bot: { elo: m.elo, playstyle: m.playstyle, ...(m.made ? { made: m.made.id, look: m.made.look, level: m.made.level, ...(m.counts === false ? { counts: false as const } : {}) } : {}) },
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

  /** The bot of the last game, and what it took from it */
  const [afterGame, setAfterGame] = useState<AfterGameState | null>(null);
  const teach = (m: BotMatch, result: PlayerResult) => {
    const made = m.made!;
    const t = matchTree.current;
    if (m.counts === false) return setAfterGame({ game: m.id, bot: made, error: "Partie pour le fun : rien ne change pour lui." });
    if (t.getMainlineNodes().length < BOT_MIN_PLIES) return setAfterGame({ game: m.id, bot: made, error: "Partie trop courte : il n'a rien pu apprendre." });
    if (t.root.fen !== INITIAL_FEN) return setAfterGame({ game: m.id, bot: made, error: "Il n'apprend que des parties qui partent de la position normale." });
    const pgn = t.toPgn();
    const run = () => {
      setAfterGame({ game: m.id, bot: made });
      const now = (s: Partial<AfterGameState>) => setAfterGame((a) => (a?.game === m.id ? { game: m.id, bot: made, ...s } : a));
      teachBot(serverUrlRef.current, made.id, { pgn, side: m.humanColor, result }).then(
        (lesson) => {
          now({ lesson });
          // Its new level, for the rematch and the home screen
          if (loadSettings().botMade?.id === made.id) update({ botMade: refOf(lesson.bot) });
          setMatch((x) => (x?.id === m.id ? { ...x, made: refOf(lesson.bot) } : x));
        },
        (e: unknown) => {
          const status = (e as { status?: number }).status;
          // A refusal is an answer; anything else can be tried again
          now(status && status < 500 && status !== 429 ? { error: e instanceof Error ? e.message : "" } : { error: "Le serveur ne répond pas : il n'a pas encore appris.", retry: run });
        },
      );
    };
    run();
  };

  const endMatch = useCallback(
    (m: BotMatch, label: string, result: PlayerResult) => {
      setMatchEnd(label);
      setMatchResult(result);
      turnStartedAt.current = null;
      saveMatch(m, { label, result });
      const last = result === "draw" ? undefined : m.made?.lines[result === "win" ? "loss" : "win"];
      if (last) setBotBubble(last);
      if (m.made) teach(m, result);
      if (m.story) {
        const t = matchTree.current;
        const nodes = t.getMainlineNodes();
        const startFen = t.root.fen;
        const endFen = t.current.fen;
        const q = m.humanColor === "white" ? "Q" : "q";
        const board = (f: string) => f.split(" ")[0]!;
        const mine = nodes.filter((n) => n.fen.split(" ")[1] !== (m.humanColor === "white" ? "w" : "b"));
        recordBotLevelResult(m.story, {
          won: result === "win",
          draw: result === "draw",
          fullMoves: Number(endFen.split(" ")[5] ?? 1),
          lostQueen: board(startFen).includes(q) && !board(endFen).includes(q),
          promoted: mine.some((n) => (n.san ?? "").includes("=")),
          usedHint: storyHints.current > 0,
          tookPoison: m.story.poison ? trackPiece(m.story.poison, nodes.flatMap((n) => (n.uci ? [n.uci] : []))) === null : false,
        });
        // Accuracy bonus: Stockfish measures the won game, then the third star is settled
        const need = accuracyBonusOf(m.story.levelId);
        const story = m.story;
        const fullMoves = Number(endFen.split(" ")[5] ?? 1);
        if (need && result === "win") {
          setStoryAccuracy({ id: m.id, min: need.min, value: null, pending: true });
          const pgn = t.toPgn();
          void fetchFullGameReview(serverUrlRef.current, pgn)
            .then((res) => {
              cacheReview(pgn, res);
              const acc = (m.humanColor === "white" ? res.whiteSummary : res.blackSummary).accuracy;
              settleAccuracyBonus(story, acc, fullMoves);
              setStoryAccuracy({ id: m.id, min: need.min, value: acc, pending: false });
            })
            .catch(() => {
              const ok = settleAccuracyBonus(story, null, fullMoves);
              setStoryAccuracy({ id: m.id, min: need.min, value: null, pending: false, fallback: ok });
            });
        } else setStoryAccuracy(null);
      }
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
          // Lucien in Maître: the bot gains more on each of its moves
          const extra = mover !== m.humanColor ? (m.story?.botIncrement ?? 0) : 0;
          setBotClocks({ ...prev, [key]: Math.max(0, left - elapsed + (m.increment + extra) * 1000), syncedAt: Date.now() });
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

  /** Hints asked during a story game (stars, Difficile cap) */
  const storyHints = useRef(0);
  const startMatch = (
    color: Side | "random",
    opts: { fen?: string; resume?: SavedGameRecord; demo?: boolean; story?: StoryBotLevel; made?: MadeRef | null; counts?: boolean } = {},
  ) => {
    const saved = opts.resume;
    const story = opts.story;
    const chosen = opts.made !== undefined ? opts.made : myBot;
    const savedBot = saved?.bot;
    // A resumed game: the bot as it was; its lines too when it is still the one in the settings
    const made: MadeRef | null =
      opts.demo || story
        ? null
        : saved
          ? savedBot?.made && savedBot.look
            ? { role: "", lines: {}, ...(settings.botMade?.id === savedBot.made ? settings.botMade : {}), id: savedBot.made, name: opponentOf(saved).replace(/ \(niveau \d+\)$/, ""), look: savedBot.look, level: savedBot.level ?? 1 }
            : null
          : chosen;
    const humanColor: Side =
      story?.playerColor ?? saved?.playerColor ?? (color === "random" ? (Math.random() < 0.5 ? "white" : "black") : color);
    const now = Date.now();
    const m: BotMatch = {
      ...(opts.demo ? { demo: true } : {}),
      id: saved?.id ?? `bot_${now}_${Math.random().toString(36).slice(2, 6)}`,
      startedAt: saved?.timestamp ?? now,
      humanColor,
      ...(made ? { made } : {}),
      ...(made && !(saved ? savedBot?.counts !== false : (opts.counts ?? settings.botCounts !== false)) ? { counts: false as const } : {}),
      elo: saved?.bot?.elo ?? (made ? eloOfRef(made) : settings.botElo),
      playstyle: saved?.bot?.playstyle ?? settings.botPlaystyle,
      // A resumed game keeps the time each side had after the last move
      minutes: opts.demo ? 0 : saved ? (saved.clocks?.minutes ?? 0) : settings.botMinutes,
      increment: opts.demo ? 0 : saved ? (saved.clocks?.increment ?? 0) : settings.botIncrement,
      hints: opts.demo || settings.botHints,
      takeback: opts.demo || settings.botTakeback,
      coach: opts.demo || settings.botCoach,
      ...(story
        ? {
            story,
            elo: Math.max(400, Math.min(3200, Math.round(story.elo))),
            playstyle: story.playstyle,
            minutes: story.minutes,
            increment: story.increment,
            hints: story.hints,
            takeback: story.takeback,
          }
        : {}),
    };
    storyHints.current = 0;
    hasMatch.current = true;
    // Chess960 draws a new position for each game
    matchTree.current = new GameTree(opts.demo || saved ? INITIAL_FEN : story ? (story.fen ?? INITIAL_FEN) : (opts.fen ?? (resolveStartFen(settings.botFen) || INITIAL_FEN)));
    if (saved) matchTree.current.loadPgnMoves(saved.pgn);
    const ms = m.minutes * 60_000 || null;
    const resumedClocks = saved?.clocks && matchTree.current.root.children.length > 0;
    // Clocks start after the first move, or right away when a game is resumed
    turnStartedAt.current = resumedClocks ? performance.now() : null;
    setBotClocks(
      resumedClocks
        ? { whiteMs: saved.clocks!.whiteMs, blackMs: saved.clocks!.blackMs, syncedAt: now }
        : (() => {
            // The Countess in Maître: she starts with more time
            const botExtra = ms && m.story?.botExtraSeconds ? m.story.botExtraSeconds * 1000 : 0;
            return {
              whiteMs: ms === null ? null : ms + (humanColor === "white" ? 0 : botExtra),
              blackMs: ms === null ? null : ms + (humanColor === "black" ? 0 : botExtra),
              syncedAt: now,
            };
          })(),
    );
    setMatch(m);
    setOrientation(humanColor);
    setMatchEnd(null);
    setPhonePanel("none");
    setBotError(null);
    setBotBubble(saved ? null : (made?.lines.hello ?? null));
    lastEval.current = EVEN;
    lastMatchWin.current = null;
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
    // Guided tour: a scripted reply, worked out here (no server, no account)
    const demoMove = (): Promise<BotMoveResponse> => {
      const legal = t.getLegalDests();
      const ok = (u: string) => legal.get(u.slice(0, 2))?.includes(u.slice(2, 4));
      const ply = Math.floor(t.current.ply / 2);
      const wanted = DEMO_REPLIES[ply]?.find(ok) ?? [...legal].flatMap(([from, tos]) => tos.map((to) => from + to))[0]!;
      return Promise.resolve({ uci: wanted, san: "", evalCpWhite: 0, source: "style_engine", flavorLine: "À toi de jouer !" });
    };
    void Promise.all([
      match.demo ? demoMove() : fetchBotMove(serverUrl, t.current.fen, sansOf(t.getPathToCurrent()), {
        ...(match.made ? { made: match.made.id } : {}),
        engine: settings.botHuman && health?.maiaAvailable && !match.story && match.elo >= 1050 && match.elo <= 1950 && matchTree.current.root.fen === INITIAL_FEN ? "maia1" : "maia2",
        elo: match.elo,
        adaptive: false,
        playstyle: match.playstyle,
        // Grimault's rule: no capture before his Nth move
        ...(match.story?.noCaptureUntil &&
        t.getPathToCurrent().filter((n) => n.uci && n.fen.split(" ")[1] !== botColor[0]).length < match.story.noCaptureUntil - 1
          ? { noCapture: true }
          : {}),
      }),
      new Promise((r) => setTimeout(r, settings.botDelayMs)),
    ])
      .then(([res]) => {
        if (cancelled || !res.uci) return;
        const before = t.current;
        const fenBefore = before.fen;
        const played = t.playUci(res.uci);
        if (!played) return;
        // What the position really says (check, threat, hanging piece) beats a generic line
        const lines = match.made?.lines;
        const own = !lines
          ? undefined
          : played.isCheck
            ? lines.check
            : played.isCapture && Math.random() < 0.5
              ? lines.capture
              : before?.isCapture && Math.random() < 0.5
                ? lines.hurt
                : undefined;
        setBotBubble(own || (botRemark(fenBefore, res.uci, match.humanColor) ?? res.flavorLine) || null);
        afterMatchMove(match, botColor, played);
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        const gone = match.made && (e as { status?: number }).status === 404;
        setBotError(gone ? "Ce bot n'existe plus, ou n'est plus ouvert aux amis." : "Le moteur ne répond pas. Vérifie la connexion au serveur.");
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
    async (pgn: string, record?: SavedGameRecord, color?: "white" | "black", summary = false, save = true) => {
      const variant = variantOfPgn(pgn);
      const fresh = new GameTree(variant === "standard" ? undefined : VARIANTS[variant].fen, variant);
      const loaded = fresh.loadPgnMoves(pgn);
      fresh.goToStart();
      analysisTree.current = fresh;
      lastEval.current = EVEN;
      setOrientation(record?.playerColor ?? color ?? "white");
      resetCoach();
      setReview(null);
      setNotice(null);
      setReviewError(loaded === 0 ? "Fichier illisible : aucun coup valide trouvé." : null);
      setSummaryRecord(record ?? null);
      // From the home screen and the game list: the summary first, the board one click away
      navigate(summary ? "game_summary" : "analysis");
      bumpTree();
      if (loaded === 0) return;
      // Stockfish does not know the variants' rules: the game is replayed move by move, without a bill
      if (variant !== "standard") {
        setReviewLoading(false);
        setNotice(`Partie en variante « ${VARIANTS[variant].label} » : pas de bilan ni de moteur (Stockfish ne connaît pas ces règles). Tu peux la rejouer coup par coup.`);
        if (summary) navigate("analysis");
        return;
      }

      // Already analysed on this device: instant
      const kept = cachedReview(pgn);
      setReviewLoading(!kept);
      try {
        // Analysed on another device: from the account, else Stockfish now
        const fromAccount = !kept && accountRef.current ? await fetchReview(serverUrl, pgn) : null;
        const res = kept ?? fromAccount ?? (await fetchFullGameReview(serverUrl, pgn));
        if (analysisTree.current !== fresh) return; // another game was opened meanwhile
        if (!kept && !fromAccount) {
          cacheReview(pgn, res);
          if (accountRef.current) void pushReview(serverUrl, pgn, res).catch(() => {});
        }
        // Comments worked out again: older stored reviews get the explained ones too
        setReview(explainReview(res));
        // A friend's game is only looked at: it never joins the player's own list
        if (record && save) {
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
          // The browser's own words ("Failed to fetch") say nothing to a player
          const offline = err instanceof TypeError || !navigator.onLine;
          setReviewError(
            offline
              ? "Le serveur GambitLab ne répond pas. Vérifie ta connexion ; en attendant, tu peux revoir la partie coup par coup."
              : `Stockfish n'a pas pu lire cette partie (${err instanceof Error ? err.message : "erreur du serveur"}). Tu peux la revoir coup par coup.`,
          );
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

  // ------------------------------------------------------------- Exercises
  /** Stockfish's best line from the exercise position, asked for once */
  const drillBest = useRef<{ fen: string; line: EngineAnalyzeResponse["lines"][number] } | null>(null);
  const drillPuzzle = drill ? drill.list[drill.index]! : null;

  const pieceOf = (fen: string, uci: string) => /^(L[ea] [^ ]+ [a-h][1-8])/.exec(describeMove(fen, uci))?.[1] ?? "ta pièce";
  /** A line of moves from a position, in plain words */
  const lineInWords = (fen: string, pvUci: string[], plies = 5) => {
    const t = new GameTree(fen);
    const out: string[] = [];
    for (const uci of pvUci.slice(0, plies)) {
      const before = t.current.fen;
      if (!t.playUci(uci)) break;
      out.push(describeMove(before, uci));
    }
    return out;
  };
  const bestFor = async (fen: string) => {
    if (drillBest.current?.fen === fen) return drillBest.current.line;
    const r = await fetchEngineAnalysis(serverUrl, fen, [], 14, 1);
    const line = r.lines[0]!;
    drillBest.current = { fen, line };
    return line;
  };

  /** "Ton coup dans la partie" row, and its arrow, shown from the start */
  const gameRow = (d: { gameUci: string | null; gameEval: string | null }, p: CriticalBlunderPuzzle): DrillRow[] =>
    d.gameUci
      ? [{ tone: "game", kind: gameKind(p), label: "Ton coup dans la partie", move: describeMove(p.fenBefore, d.gameUci), eval: d.gameEval ?? undefined }]
      : [];
  const gameKind = (p: CriticalBlunderPuzzle) => (p.evalDropPawns >= 3 ? "blunder" : "mistake");
  const gameArrow = (d: { gameUci: string | null }): BoardArrowShape[] => (d.gameUci ? [arrowOf(d.gameUci, "paleRed")] : []);
  const gameBadge = (d: { gameUci: string | null }, p: CriticalBlunderPuzzle) => (d.gameUci ? { square: d.gameUci.slice(2, 4), kind: gameKind(p) } : null);

  /** Where the exercises came from, to go back to the game review */
  const drillReturn = useRef<{ pgn: string; review: GameReviewResponse; ply: number; orientation: Side; screen: ScreenMode } | null>(null);
  const [summaryRecord, setSummaryRecord] = useState<SavedGameRecord | null>(null);
  summaryRecordRef.current = summaryRecord;
  // The summary fills in once its review is there: put it back where it was then
  useLayoutEffect(() => {
    if (screen === "game_summary" && review) scrollRef.current?.scrollTo(0, scrollMemo.current[scrollKey.current] ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [review, screen]);

  // The player's mistakes in the reviewed game, as exercises (side at the bottom of the board)
  const reviewDrills = useMemo(() => {
    if (!review) return [];
    // Bot games have no names in their PGN: "Dans cette partie" then
    const named = review.headers.white && review.headers.black && !(review.headers.white === "Blancs" && review.headers.black === "Noirs");
    const label = named ? `${review.headers.white} - ${review.headers.black}` : "";
    return review.plies
      .filter((pl) => pl.mover === orientation && (pl.classification === "mistake" || pl.classification === "blunder" || pl.classification === "missed_win"))
      .map((pl) => {
        const prev = review.plies[pl.ply - 2]?.evalCpWhite ?? 0;
        const sign = pl.mover === "white" ? 1 : -1;
        const drop = Math.round(Math.min(20, Math.max(0, ((prev - pl.evalCpWhite) * sign) / 100)) * 10) / 10;
        const moveNumber = Math.ceil(pl.ply / 2);
        let material = 0;
        for (const c of pl.fenBefore.split(" ")[0]!) material += ({ q: 9, r: 5, b: 3, n: 3 } as Record<string, number>)[c.toLowerCase()] ?? 0;
        const puzzle: CriticalBlunderPuzzle = {
          gameLabel: label,
          moveNumber,
          playerColor: pl.mover,
          fenBefore: pl.fenBefore,
          playedSan: pl.san,
          playedUci: pl.uci,
          winBefore: Math.round(pl.mover === "white" ? (review.plies[review.plies.indexOf(pl) - 1]?.winPercentWhite ?? 50) : 100 - (review.plies[review.plies.indexOf(pl) - 1]?.winPercentWhite ?? 50)),
          winAfter: Math.round(pl.mover === "white" ? pl.winPercentWhite : 100 - pl.winPercentWhite),
          bestSan: pl.bestSan,
          bestUci: pl.bestUci,
          evalDropPawns: drop,
          phase: material <= 26 ? "endgame" : moveNumber <= 10 ? "opening" : "middlegame",
        };
        // What happened, in words: only from the moves themselves
        const idx = review.plies.indexOf(pl);
        const next = review.plies[idx + 1];
        const themes: string[] = [];
        if (pl.classification === "missed_win") themes.push("Gain manqué");
        if (pl.bestSan.includes("#")) themes.push("Mat manqué");
        else if (pl.bestSan.includes("=")) themes.push("Promotion manquée");
        else if (pl.bestSan.includes("x") && !pl.san.includes("x")) themes.push("Prise manquée");
        else if (pl.bestSan.includes("+") && !pl.san.includes("+")) themes.push("Échec manqué");
        if (next?.san.includes("x") && next.uci.slice(2, 4) === pl.uci.slice(2, 4)) themes.push("Pièce laissée en prise");
        else if (next?.san.includes("#")) themes.push("Mat subi");
        else if (next?.san.includes("x")) themes.push("Prise adverse ensuite");
        const myWin = (w: number) => Math.round(pl.mover === "white" ? w : 100 - w);
        const before = myWin(review.plies[idx - 1]?.winPercentWhite ?? 50);
        return {
          puzzle,
          row: {
            ply: pl.ply,
            kind: pl.classification,
            moveNumber,
            played: pl.playedText,
            best: pl.bestText,
            drop,
            fen: pl.fenBefore,
            playedUci: pl.uci,
            bestUci: pl.bestUci,
            phase: puzzle.phase,
            before,
            after: myWin(pl.winPercentWhite),
            themes,
          },
        };
      });
  }, [review, orientation, showSan]);

  // Back on a summary whose review was set aside (exercises, history): reopen it, instantly from the device
  useEffect(() => {
    if (screen !== "game_summary" || review || reviewLoading || reviewError || !summaryRecord) return;
    void openReview(summaryRecord.pgn, summaryRecord, undefined, true, !summaryRecord.id.startsWith("f_"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, review, reviewLoading, reviewError, summaryRecord]);

  const drillFromReview = (index: number) => {
    if (!review) return;
    drillReturn.current = { pgn: analysisTree.current.toPgn(), review, ply: node.ply, orientation, screen };
    startDrill(reviewDrills.map((d) => d.puzzle), index);
  };
  const exitDrill = () => {
    const back = drillReturn.current;
    drillReturn.current = null;
    setDrill(null);
    if (!back) return;
    const t = new GameTree();
    t.loadPgnMoves(back.pgn);
    t.goToStart();
    for (let i = 0; i < back.ply; i++) t.goForward(0);
    analysisTree.current = t;
    setOrientation(back.orientation);
    setReview(back.review);
    bumpTree();
    if (back.screen === "game_summary") navigate("game_summary");
  };

  const startDrill = (list: CriticalBlunderPuzzle[], index: number) => {
    const p = list[index]!;
    analysisTree.current = new GameTree(p.fenBefore);
    lastEval.current = EVEN;
    setOrientation(p.playerColor);
    setReview(null);
    setReviewError(null);
    resetCoach();
    setNotice(null);
    resetCoach();
    const gameNode = new GameTree(p.fenBefore).playSan(p.playedSan);
    const gameUci = gameNode?.uci ?? null;
    const base = { gameUci, gameEval: null };
    setDrill({ list, index, status: "solving", hint: 0, tries: 0, message: null, shapes: gameArrow(base), line: [], pv: [], ...base, rows: gameRow(base, p), badge: gameBadge(base, p) });
    void bestFor(p.fenBefore).catch(() => {});
    // What the game move gave, to compare with every try
    if (gameNode) {
      void fetchEngineAnalysis(serverUrl, gameNode.fen, [], 12, 1).then(
        (r) => {
          const top = r.lines[0];
          if (!top) return;
          const gameEval = evalText(top.evalCpWhite, top.mateWhite);
          setDrill((d) => (d && d.gameUci === gameUci && d.list[d.index] === p ? { ...d, gameEval, rows: d.rows.map((row) => (row.tone === "game" ? { ...row, eval: gameEval } : row)) } : d));
        },
        () => {},
      );
    }
    if (screen !== "analysis") navigate("analysis");
    bumpTree();
  };
  const practiceBlunder = (p: CriticalBlunderPuzzle, list: CriticalBlunderPuzzle[] = [p]) => {
    drillReturn.current = null;
    startDrill(list, Math.max(0, list.indexOf(p)));
  };

  /** "avantage décisif aux Blancs (+8,0)" / "mat en 3 pour les Noirs" */
  const evalText = (cp: number, mate: number | null) => {
    const words = evalInWords(cp, mate);
    const lower = words.charAt(0).toLowerCase() + words.slice(1);
    return mate !== null ? lower : `${cp >= 0 ? "+" : ""}${(cp / 100).toFixed(1).replace(".", ",")} · ${lower}`;
  };
  const arrowOf = (uci: string, brush: BoardArrowShape["brush"]): BoardArrowShape => ({ orig: uci.slice(0, 2), dest: uci.slice(2, 4), brush });

  /** A try in the exercise: Stockfish compares it with the best move and with the game move. */
  const checkDrillMove = async (uci: string) => {
    if (!drill || !drillPuzzle) return;
    const p = drillPuzzle;
    const sign = p.playerColor === "white" ? 1 : -1;
    setDrill((d) => d && { ...d, status: "checking", tries: d.tries + 1, shapes: gameArrow(d), message: null });
    try {
      const best = await bestFor(p.fenBefore);
      const after = analysisTree.current.current.fen;
      const exact = uci === best.bestUci || uci === p.bestUci;
      const mine = exact ? null : (await fetchEngineAnalysis(serverUrl, after, [], 12, 1)).lines[0];
      const winBest = cpToWinPercent(best.evalCpWhite * sign);
      const winMine = mine ? cpToWinPercent(mine.evalCpWhite * sign) : winBest;
      const lost = mine ? Math.abs(best.evalCpWhite - mine.evalCpWhite) / 100 : 0;
      const tryRow = (tone: DrillRow["tone"], label: string): DrillRow => ({
        tone,
        label,
        move: describeMove(p.fenBefore, uci),
        eval: mine ? evalText(mine.evalCpWhite, mine.mateWhite) : evalText(best.evalCpWhite, best.mateWhite),
      });
      const bestRow: DrillRow = { tone: "best", kind: "best", label: "Le meilleur coup", move: describeMove(p.fenBefore, best.bestUci), eval: evalText(best.evalCpWhite, best.mateWhite) };
      if (!mine || winBest - winMine <= 4 || winMine >= 90) {
        const close = mine && winBest - winMine <= 4;
        setDrill((d) =>
          d && {
            ...d,
            status: "right",
            rows: [
              ...gameRow(d, p),
              { ...tryRow("ok", exact ? "Ton coup : le meilleur" : close ? "Ton coup : presque aussi fort" : "Ton coup : bon, tu restes gagnant"), kind: exact ? "best" : close ? "great" : "good" },
              ...(exact ? [] : [{ ...bestRow, label: close ? "Le choix de Stockfish" : `Encore plus fort (${lost.toFixed(1).replace(".", ",")} de mieux)` }]),
            ],
            shapes: [...gameArrow(d), arrowOf(uci, "green"), ...(exact ? [] : [arrowOf(best.bestUci, "paleGreen")])],
            badge: { square: uci.slice(2, 4), kind: exact ? "best" : close ? "great" : "good" },
            line: lineInWords(p.fenBefore, best.pvUci, 8),
            pv: best.pvUci.slice(0, 8),
          },
        );
        return;
      }
      // Wrong: how much it costs, and what the opponent would answer
      const reply = mine.bestUci;
      setDrill((d) =>
        d && {
          ...d,
          status: "wrong",
          rows: [
            ...gameRow(d, p),
            { ...tryRow("bad", "Ton essai"), kind: lost >= 3 ? "blunder" : lost >= 1 ? "mistake" : "inaccuracy", detail: `${lost.toFixed(1).replace(".", ",")} de moins que le meilleur coup` },
            ...(reply ? [{ tone: "reply" as const, label: "La réponse de l'adversaire", move: describeMove(after, reply) }] : []),
          ],
          shapes: [...gameArrow(d), arrowOf(uci, "red"), ...(reply ? [arrowOf(reply, "blue")] : [])],
          badge: { square: uci.slice(2, 4), kind: lost >= 3 ? "blunder" : lost >= 1 ? "mistake" : "inaccuracy" },
          line: [],
        },
      );
    } catch (err) {
      setDrill((d) => d && { ...d, status: "solving", message: `Vérification impossible : ${err instanceof Error ? err.message : String(err)}` });
    }
  };
  const retryDrill = () => {
    if (!drill || !drillPuzzle) return;
    analysisTree.current = new GameTree(drillPuzzle.fenBefore);
    setDrill({ ...drill, status: "solving", message: null, shapes: gameArrow(drill), rows: gameRow(drill, drillPuzzle), line: [], pv: [], badge: gameBadge(drill, drillPuzzle) });
    bumpTree();
  };
  const hintDrill = async () => {
    if (!drill || !drillPuzzle) return;
    const p = drillPuzzle;
    const best = await bestFor(p.fenBefore).catch(() => null);
    const uci = best?.bestUci ?? p.bestUci;
    const level = drill.hint === 0 ? 1 : 2;
    setDrill((d) =>
      d && {
        ...d,
        hint: level,
        message:
          level === 1
            ? `Indice : regarde ${pieceOf(p.fenBefore, uci).replace(/^L/, "l")} (cercle jaune).`
            : `Indice : ${describeMove(p.fenBefore, uci).toLowerCase()} (flèche jaune).`,
        shapes: [...gameArrow(d), level === 1 ? { orig: uci.slice(0, 2), brush: "yellow" } : arrowOf(uci, "yellow")],
      },
    );
  };
  const revealDrill = async () => {
    if (!drill || !drillPuzzle) return;
    const p = drillPuzzle;
    analysisTree.current = new GameTree(p.fenBefore);
    bumpTree();
    try {
      const best = await bestFor(p.fenBefore);
      setDrill((d) =>
        d && {
          ...d,
          status: "revealed",
          message: null,
          rows: [...gameRow(d, p), { tone: "best", kind: "best", label: "Le meilleur coup", move: describeMove(p.fenBefore, best.bestUci), eval: evalText(best.evalCpWhite, best.mateWhite) }],
          shapes: [...gameArrow(d), arrowOf(best.bestUci, "green")],
          badge: { square: best.bestUci.slice(2, 4), kind: "best" },
          line: lineInWords(p.fenBefore, best.pvUci, 8),
          pv: best.pvUci.slice(0, 8),
        },
      );
    } catch (err) {
      setDrill((d) => d && { ...d, message: `Solution indisponible : ${err instanceof Error ? err.message : String(err)}` });
    }
  };
  useEffect(() => setDrillStep(0), [drill?.index, drill?.status, drill?.list]);
  /** Positions along Stockfish's line, for stepping through it */
  const lineFens = useMemo(() => {
    if (!drill || !drillPuzzle || !drill.pv.length) return [];
    const t = new GameTree(drillPuzzle.fenBefore);
    const out = [drillPuzzle.fenBefore];
    for (const uci of drill.pv) {
      if (!t.playUci(uci)) break;
      out.push(t.current.fen);
    }
    return out;
  }, [drill, drillPuzzle]);
  const stepping = Boolean(drill && drillStep > 0 && lineFens[drillStep]);

  // Leaving the analysis screen ends the exercise
  useEffect(() => {
    if (screen !== "analysis") setDrill(null);
  }, [screen]);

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
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (screen === "bot_match" || screen === "multiplayer_match") {
        // During a game: the arrows look back through the moves, the game itself goes on
        const shown = peekPly ?? livePly;
        if (e.key === "ArrowLeft") peekTo(shown - 1);
        else if (e.key === "ArrowRight") peekTo(shown + 1);
        else if (e.key === "ArrowUp") peekTo(0);
        else if (e.key === "ArrowDown") peekTo(null);
        else return;
        e.preventDefault();
        return;
      }
      if (screen !== "analysis") return;
      if (e.key === "ArrowLeft") nav("back");
      else if (e.key === "ArrowRight") nav("forward");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, nav, peekPly, livePly]);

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
      if (drill && drill.status !== "solving") return;
      const played = analysisTree.current.playUci(uci);
      if (!played) return;
      const st = analysisTree.current.getStatus();
      playMoveSound(st.isCheckmate, st.isCheck, played.isCapture, played.isCastle);
      bumpTree();
      if (drill) void checkDrillMove(played.uci ?? uci);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [screen, room, match, matchEnd, afterMatchMove, playMoveSound, bumpTree, drill],
  );

  const movableColor: Side | "both" | "none" =
    // Looking at an earlier move: nothing to play on that board
    peek !== null
      ? "none"
      : // Your colour even during the opponent's turn: a move then becomes a premove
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
          : drill && drillPuzzle
            ? drill.status === "solving" && !stepping
              ? drillPuzzle.playerColor
              : "none"
            : "both";

  const boardFen = peekFen ?? (stepping ? lineFens[drillStep]! : previewing && matched ? matched.fenBefore : fen);
  const shapes = useMemo((): BoardArrowShape[] => {
    if (screen === "analysis" && drill && stepping) {
      // The player's moves in green, the opponent's in blue
      return [{ orig: drill.pv[drillStep - 1]!.slice(0, 2), dest: drill.pv[drillStep - 1]!.slice(2, 4), brush: drillStep % 2 === 1 ? "green" : "blue" }];
    }
    if (screen === "analysis" && drill)
      return coachShapes && coachShapes.fen === boardFen
        ? [...drill.shapes.filter((d) => !coachShapes.shapes.some((c) => c.orig === d.orig && c.dest === d.dest)), ...coachShapes.shapes]
        : drill.shapes;
    if (coachShapes && coachShapes.fen === boardFen) return coachShapes.shapes;
    const arrow = (uci: string, brush: BoardArrowShape["brush"]): BoardArrowShape => ({
      orig: uci.slice(0, 2),
      dest: uci.slice(2, 4),
      brush,
    });
    if (screen === "analysis") {
      if (previewing && matched) return [arrow(matched.uci, "red"), arrow(matched.bestUci, "green")];
      // The move that led here, in the colour of its verdict (pale blue for a free move or a variation)
      const played: BoardArrowShape[] =
        settings.moveArrows && node.uci
          ? [
              {
                ...arrow(node.uci, "green"),
                brush: !matched
                  ? variantKind === "inaccuracy"
                    ? "yellow"
                    : variantKind === "mistake" || variantKind === "blunder"
                      ? "red"
                      : variantKind
                        ? "green"
                        : "paleBlue"
                  : matched.classification === "inaccuracy"
                    ? "yellow"
                    : matched.classification === "mistake" || matched.classification === "blunder" || matched.classification === "missed_win"
                      ? "red"
                      : "green",
              },
            ]
          : [];
      if (engineShapes) return [...played, ...engineShapes];
      const best = liveHere?.lines[0];
      return !review && settings.showEngineArrows && best && node.ply > 0 ? [...played, arrow(best.bestUci, "paleGreen")] : played;
    }
    const best = liveHere?.lines[0];
    if (screen === "bot_match" && best && hintStage > 0) {
      return hintStage === 1
        ? [{ orig: best.bestUci.slice(0, 2), brush: "yellow" }]
        : [arrow(best.bestUci, "green")];
    }
    return [];
  }, [screen, previewing, matched, liveHere, review, settings.showEngineArrows, settings.moveArrows, node.ply, node.uci, hintStage, coachShapes, boardFen, drill, stepping, drillStep, variantKind, engineShapes]);

  const lastMove = useMemo((): [string, string] | undefined => {
    if (peek !== null) return peekUci ? [peekUci.slice(0, 2), peekUci.slice(2, 4)] : undefined;
    return node.uci && !previewing ? [node.uci.slice(0, 2), node.uci.slice(2, 4)] : undefined;
  }, [node.uci, previewing, peek, peekUci]);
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
    if (match?.story) storyHints.current += 1;
    setHintText(
      stage === 1
        ? `Regarde ta pièce entourée, en ${top.bestUci.slice(0, 2)}.`
        : `${describeMove(fen, top.bestUci)}.`,
    );
  };

  const ask = async (question: string) => {
    // The AI coach is for signed-in players (bots and analysis stay open to everyone)
    if (!accountRef.current) {
      setCoachMessages((m) => [
        ...m,
        { role: "player", text: question },
        { role: "coach", text: "Je suis réservé aux joueurs connectés. Crée ton compte gratuit (sans mot de passe) depuis ton menu, puis repose-moi ta question." },
      ]);
      needAccount("Le coach IA est réservé aux joueurs connectés. Ton compte est gratuit et sans mot de passe.", () => void ask(question));
      return;
    }
    const epoch = coachEpoch.current;
    const history = coachMessages.slice(-4);
    setCoachMessages((m) => [...m, { role: "player", text: question }]);
    setCoachLoading(true);
    const reply = (text: string) => {
      if (epoch === coachEpoch.current) setCoachMessages((m) => [...m, { role: "coach", text }]);
    };
    try {
      // Exercise: the coach talks about the exercise position, the game move and the best one
      if (drill && drillPuzzle) {
        const p = drillPuzzle;
        const best = await bestFor(p.fenBefore).catch(() => null);
        const cur = analysisTree.current.current;
        const tryUci = cur.ply === 1 && cur.uci ? cur.uci : null;
        const known: Array<{ fenBefore: string; uci: string }> = [];
        if (drill.gameUci) known.push({ fenBefore: p.fenBefore, uci: drill.gameUci });
        if (tryUci) known.push({ fenBefore: p.fenBefore, uci: tryUci });
        const planText: string[] = [];
        if (best) {
          const line = new GameTree(p.fenBefore);
          for (const uci of best.pvUci.slice(0, 4)) {
            const at = line.current.fen;
            if (!line.playUci(uci)) break;
            known.push({ fenBefore: at, uci });
            planText.push(describeMove(at, uci));
          }
        }
        const facts = [
          ...(drill.gameUci ? [`Dans sa partie, le joueur a joué : ${describeMove(p.fenBefore, drill.gameUci)}. C'était une erreur.`] : []),
          ...(drill.gameEval ? [`Après ce coup de la partie : ${drill.gameEval}.`] : []),
          ...(tryUci ? [`À l'exercice, il vient d'essayer : ${describeMove(p.fenBefore, tryUci)}.`] : []),
          ...(best ? [`Avec le meilleur coup : ${evalInWords(best.evalCpWhite, best.mateWhite)}.`] : []),
          ...positionFacts(p.fenBefore, p.playerColor),
        ];
        const req = (q: string) =>
          askCoach(
            {
              fen: p.fenBefore,
              boardText: describePosition(p.fenBefore),
              facts,
              planText,
              lastMoveText: drill.gameUci ? describeMove(p.fenBefore, drill.gameUci) : undefined,
              bestMoveSan: best?.bestSan,
              bestMoveText: best ? describeMove(p.fenBefore, best.bestUci) : undefined,
              classification: p.evalDropPawns >= 3 ? "blunder" : "mistake",
              playerColor: p.playerColor,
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
        let res = await req(question);
        let errors = findCoachErrors(res.explanation, p.fenBefore, known);
        if (errors.length > 0) {
          res = await req(`${question}\n(Ta réponse précédente citait des éléments faux : ${errors.join(", ")}. Recommence sans eux.)`);
          errors = findCoachErrors(res.explanation, p.fenBefore, known);
        }
        if (!errors.length && settings.coachArrows && epoch === coachEpoch.current) {
          // Arrows for what the coach talks about; the solution only once it is found or shown
          const mv = (uci: string, brush: BoardArrowShape["brush"]): BoardArrowShape => ({ orig: uci.slice(0, 2), dest: uci.slice(2, 4), brush });
          const solved = drill.status === "right" || drill.status === "revealed";
          const arrows = [
            ...(drill.gameUci ? [mv(drill.gameUci, "paleRed" as BoardArrowShape["brush"])] : []),
            ...(solved && best ? [mv(best.bestUci, "green")] : []),
            ...(solved && best?.pvUci[1] ? [mv(best.pvUci[1], "blue")] : []),
          ];
          const used = new Set(arrows.flatMap((a) => [a.orig, a.dest]));
          const cited = [...new Set(res.explanation.match(/\b[a-h][1-8]\b/g) ?? [])].filter((sq) => !used.has(sq)).slice(0, 4);
          setCoachShapes({ fen: p.fenBefore, shapes: [...arrows, ...cited.map((orig) => ({ orig, brush: "yellow" as const }))] });
        }
        reply(errors.length ? "Je préfère ne pas affirmer quelque chose de faux sur cette position : regarde la suite prévue par Stockfish, ou repose ta question autrement." : res.explanation);
        return;
      }
      // Who played the last move: the coach must not blame the player for the opponent's move
      const player = screen === "bot_match" && match ? match.humanColor : orientation;
      const before = path[path.length - 2]?.fen ?? tree.root.fen;
      const lastMover: Side | null = node.uci ? (before.split(" ")[1] === "w" ? "white" : "black") : null;
      // A reviewed move is discussed as a decision only when it is the player's own; otherwise the
      // coach talks about the position on the board now
      const m = matched && lastMover === player ? matched : null;
      // On a reviewed move, talk about the decision (position before it); otherwise about the board
      const top = m ? undefined : (await analysisHere())?.lines[0];
      const bestMoveText = m?.bestText ?? (top ? describeMove(fen, top.bestUci) : undefined);
      const coachFen = m?.fenBefore ?? fen;
      const evalText = m
        ? evalInWords(m.evalCpWhite, m.mateWhite)
        : top
          ? evalInWords(top.evalCpWhite, top.mateWhite)
          : null;
      // In words: small models misread raw numbers
      const colorFr = (c: Side) => (c === "white" ? "les blancs" : "les noirs");
      const facts = [
        ...(lastMover && node.uci
          ? [
              lastMover === player
                ? `Le dernier coup (${describeMove(before, node.uci)}) a été joué par le joueur (${colorFr(player)}).`
                : `Le dernier coup (${describeMove(before, node.uci)}) a été joué par l'adversaire (${colorFr(lastMover)}), pas par le joueur.`,
            ]
          : []),
        ...(m ? [] : [`La question porte sur la position actuelle : c'est aux ${colorFr(fen.split(" ")[1] === "w" ? "white" : "black").slice(4)} de jouer.`]),
        ...(evalText ? [`Évaluation de Stockfish : ${evalText}.`] : []),
        ...positionFacts(coachFen, player),
      ];
      // Every move the coach is told about, with the position it is played in
      const known: Array<{ fenBefore: string; uci: string }> = [];
      if (m) known.push({ fenBefore: coachFen, uci: m.uci }, { fenBefore: coachFen, uci: m.bestUci });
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
          lastMoveText: m?.playedText ?? (node.uci ? describeMove(before, node.uci) : undefined),
          bestMoveSan: m?.bestSan ?? top?.bestSan,
          bestMoveText,
          classification: m?.classification,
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
        const best = m?.bestUci ?? top?.bestUci;
        const answerUci = top?.pvUci[1];
        const arrows = [
          ...(m && m.uci !== m.bestUci ? [move(m.uci, "red")] : []),
          ...(best ? [move(best, "green")] : []),
          ...(answerUci && planText.length > 1 ? [move(answerUci, "blue")] : []),
        ];
        const used = new Set(arrows.flatMap((a) => [a.orig, a.dest]));
        const cited = [...new Set(answer.match(/\b[a-h][1-8]\b/g) ?? [])].filter((sq) => !used.has(sq)).slice(0, 4);
        setCoachShapes({ fen: coachFen, shapes: [...arrows, ...cited.map((orig) => ({ orig, brush: "yellow" as const }))] });
        // A reviewed move is discussed on the position before it
        if (m) setPreviewing(true);
      }
      // Small LLMs can misquote squares: the exact engine move always closes the answer
      reply(bestMoveText ? `${answer}\n\nStockfish conseille : ${bestMoveText}.` : answer);
    } catch (err) {
      reply(err instanceof Error ? err.message : "Le coach ne répond pas.");
    } finally {
      if (epoch === coachEpoch.current) setCoachLoading(false);
    }
  };

  // ------------------------------------------------------------------- Keyboard lights
  const litGame = ((): LitGame | null => {
    if (phone) return null;
    const left = (ms: number | null, all: number, running: boolean, since: number) => (ms === null || !all ? null : (ms - (running ? Date.now() - since : 0)) / all);
    if (screen === "multiplayer_match" && room && room.yourColor !== "spectator" && room.status !== "waiting" && !room.variant) {
      const { yourColor: mine, clocks } = room;
      return {
        id: room.gameId, mine, fen: room.fen, sans: room.movesSan, uci: room.movesUci.at(-1),
        time: () => left(mine === "white" ? clocks.whiteMs : clocks.blackMs, clocks.initialSeconds * 1000, room.status === "active" && clocks.activeColor === mine, room.receivedAt),
        result: room.status !== "finished" ? null : room.winner === "draw" || !room.winner ? "draw" : room.winner === mine ? "win" : "loss",
      };
    }
    if (screen === "bot_match" && match && !match.demo) {
      const line = matchTree.current.getMainlineNodes();
      const last = line.at(-1) ?? matchTree.current.root;
      const mine = match.humanColor;
      const running = line.length > 0 && !matchEnd && (last.fen.split(" ")[1] === "w") === (mine === "white");
      return {
        id: match.id, mine, fen: last.fen, sans: line.map((n) => n.san ?? ""), uci: last.uci ?? undefined,
        time: () => left(mine === "white" ? clocksRef.current.whiteMs : clocksRef.current.blackMs, match.minutes * 60_000, running, clocksRef.current.syncedAt),
        result: matchEnd ? (matchResult ?? "draw") : null,
      };
    }
    return null;
  })();
  useKeyboardLights(serverUrl, account?.id ?? null, litGame);

  // ------------------------------------------------------------------- Players
  const material = useMemo(() => getMaterialSummary(boardFen, tree.root.fen), [boardFen, tree]);
  const myAvatar = (
    <TitleAura id={account?.title} small>
      <Avatar avatar={settings.avatar} color={settings.avatarColor} photo={account?.photo} />
    </TitleAura>
  );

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
          title={profile?.title}
          avatar={
            <TitleAura id={profile?.title} small>
              <Avatar avatar={profile?.avatar ?? "knight"} color={profile?.color ?? "slate"} photo={profile?.photo} />
            </TitleAura>
          }
          onShowProfile={
            name && profile
              ? () =>
                  room.yourColor === side
                    ? showMyPage()
                    : showPlayer({ name, profile, gamesNote: "Ajoute ce joueur en ami pour voir ses statistiques détaillées et ses dernières parties." })
              : undefined
          }
          baseClockMs={room.clocks.initialSeconds === 0 ? null : side === "white" ? room.clocks.whiteMs : room.clocks.blackMs}
          clockSyncedAt={room.receivedAt}
          clockActive={room.status === "active" && room.clocks.activeColor === side}
        />
      );
    }
    if (screen === "bot_match" && match) {
      const isBot = side !== match.humanColor;
      return (
        <PlayerBar
          {...common}
          name={isBot ? (match.story?.opponentName ?? match.made?.name ?? personaOf(match.playstyle).name) : myName}
          subtitle={isBot ? (match.story ? `Histoire · ${MODE_LABEL[match.story.mode]}` : match.made ? `Niveau ${match.made.level}${match.counts === false ? ", pour le fun" : ""}` : `${match.elo} Elo`) : undefined}
          title={isBot ? null : account?.title}
          avatar={
            isBot ? (
              match.story?.speaker ? (
                <Portrait who={match.story.speaker} look={match.story.look} mood={botMood} className="w-9 h-9" />
              ) : match.made ? (
                <BotFace look={match.made.look} mood={botMood} />
              ) : (
                <BotPortrait playstyle={match.playstyle} elo={match.elo} mood={botMood} />
              )
            ) : (
              myAvatar
            )
          }
          onShowProfile={isBot ? undefined : () => showMyPage()}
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
            isBot && settings.showBotChat && settings.botChatTop === false ? (botThinking ? "Je réfléchis..." : botBubble) : null
          }
        />
      );
    }
    const headers = review?.headers;
    const summary = side === "white" ? review?.whiteSummary : review?.blackSummary;
    return (
      <PlayerBar
        {...common}
        name={(summaryRecord ? (side === "white" ? summaryRecord.whiteName : summaryRecord.blackName) : side === "white" ? headers?.white : headers?.black) ?? sideLabel(side)}
        subtitle={
          review && summary
            ? (() => {
                const l = playedLevel(review.plies, side);
                return l ? `≈ ${l.mid.toLocaleString("fr-FR")}` : `${Math.round(summary.accuracy)} %`;
              })()
            : undefined
        }
        avatar={(() => {
          const name = (summaryRecord ? (side === "white" ? summaryRecord.whiteName : summaryRecord.blackName) : side === "white" ? headers?.white : headers?.black) ?? "";
          const rec = summaryRecord;
          const me = settings.name.trim().toLowerCase();
          const cc = settings.chesscom?.username.toLowerCase();
          const mine = rec?.playerColor ? rec.playerColor === side : !!name && (name.toLowerCase() === me || name.toLowerCase() === cc);
          if (mine && rec?.id.startsWith("f_") && playerPage)
            return <Avatar avatar={playerPage.profile.avatar} color={playerPage.profile.color} photo={playerPage.profile.photo} />;
          if (mine) return myAvatar;
          if (rec) return <OpponentAvatar game={rec} size="w-9 h-9 text-sm" />;
          return name ? <NameAvatar name={name} size="w-9 h-9 text-sm" /> : <Avatar avatar="knight" color="slate" />;
        })()}
        baseClockMs={null}
      />
    );
  };

  // ---------------------------------------------------------------- Move lists
  const moveList = (empty: string): ReactNode => {
    const shown = peek ?? sans.length;
    const cell = (ply: number) =>
      sans[ply - 1] ? (
        <button
          type="button"
          onClick={() => peekTo(ply)}
          className={`text-left rounded px-1 -mx-1 ${shown === ply ? "bg-zinc-700 text-white" : "text-zinc-200 hover:bg-zinc-800"}`}
        >
          {showSan(sans[ply - 1]!)}
        </button>
      ) : (
        <span />
      );
    return (
      <div className="space-y-2">
        {inMatch && sans.length > 0 && (
          <div className="flex items-center gap-1.5">
            {(
              [
                [ChevronsLeft, "Début de la partie", () => peekTo(0), shown === 0],
                [ChevronLeft, "Coup précédent (flèche gauche)", () => peekTo(shown - 1), shown === 0],
                [ChevronRight, "Coup suivant (flèche droite)", () => peekTo(shown + 1), peek === null],
                [ChevronsRight, "Position actuelle", () => peekTo(null), peek === null],
              ] as const
            ).map(([Icon, label, run, off]) => (
              <button
                key={label}
                type="button"
                title={label}
                aria-label={label}
                disabled={off}
                onClick={run}
                className="flex-1 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 disabled:opacity-30 flex justify-center"
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        )}
        {peek !== null && (
          <button
            type="button"
            onClick={() => peekTo(null)}
            className="w-full rounded-lg bg-sky-500/15 border border-sky-500/40 px-3 py-2 text-sm text-sky-100 hover:bg-sky-500/25 text-left"
          >
            Tu regardes le coup {Math.ceil(peek / 2) || "de départ"}{peek ? (peek % 2 === 1 ? " des Blancs" : " des Noirs") : ""}. <strong>Revenir à la partie</strong>
          </button>
        )}
        <div className="max-h-52 overflow-y-auto overscroll-contain rounded-xl bg-zinc-950 border border-zinc-800 p-2 text-sm">
          {sans.length === 0 ? (
            <p className="text-zinc-500 text-center py-3">{empty}</p>
          ) : (
            Array.from({ length: Math.ceil(sans.length / 2) }, (_, i) => (
              <div key={i} className="grid grid-cols-[2.5rem_1fr_1fr] px-2 py-0.5">
                <span className="text-zinc-500">{i + 1}.</span>
                {cell(i * 2 + 1)}
                {cell(i * 2 + 2)}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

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
        {...menuProps(() => {
          const fen = t.getNode(id)?.fen ?? "";
          return [
            { label: "Aller à ce coup", icon: Navigation, onClick: () => (t.selectNode(id), bumpTree()) },
            { label: "Copier la position (FEN)", icon: Copy, onClick: () => void copyTextUniversal(fen) },
            {
              label: "Jouer d'ici contre le bot",
              icon: Bot,
              hidden: !fen || new GameTree(fen).getStatus().isGameOver,
              onClick: () => startMatch(fen.split(" ")[1] === "w" ? "white" : "black", { fen }),
            },
          ];
        })}
        onClick={() => {
          t.selectNode(id);
          bumpTree();
        }}
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-sm ${
          id === node.id ? "bg-amber-500 text-white font-bold" : "text-zinc-200 hover:bg-zinc-800"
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

  const foreignSummary = summaryRecord?.id.startsWith("f_") === true;
  const resumable = games.filter((g) => g.inProgress && g.mode === "bot" && g.bot && !g.resumeHidden).slice(0, 1);
  const recentGames = games.filter((g) => !resumable.includes(g)).slice(0, 6);
  // Home banner: every game, Chess.com ones included
  const stats = useMemo(() => computeStats(games, true), [games]);
  const ccGames = useMemo(() => games.filter((g) => g.mode === "chesscom" && g.playerResult).length, [games]);
  /** Empty board, no game loaded */
  const freshBoard = () => {
    analysisTree.current = new GameTree();
    lastEval.current = EVEN;
    setReview(null);
    setNotice(null);
    setReviewError(null);
    setReviewLoading(false);
    setSummaryRecord(null);
    bumpTree();
  };
  /** Leaves the Analyser choices for the board; "Retour" will come back to them */
  const leaveAnalysisHome = () => {
    prevScreen.current = "analysis";
    setAnalysisHome(false);
  };
  /** A room that could not be opened (expired invite, wrong code): a message, not an empty board */
  const roomFailed = screen === "multiplayer_match" && !room && Boolean(wsError);
  const boardScreen =
    screen === "bot_match" || (screen === "multiplayer_match" && !roomFailed) || (screen === "analysis" && !analysisHome);

  /** A pasted game opens its review; a pasted position, the free board from there */
  const [pasteError, setPasteError] = useState<string | null>(null);
  const openPasted = (text: string) => {
    const pasted = text.trim();
    if (!looksLikeFen(pasted)) {
      if (new GameTree().loadPgnMoves(pasted) === 0 && !/\[(FEN|Variant) /i.test(pasted)) return setPasteError("Aucun coup lisible ici. Un PGN ressemble à « 1. e4 e5 2. Nf3 Nc6 ».");
      return void openReview(pasted);
    }
    // Chess sites cut the counters off: they only matter for the fifty-move rule
    const fen = pasted.split(/\s+/).concat(["w", "-", "-", "0", "1"].slice(pasted.split(/\s+/).length - 1)).slice(0, 6).join(" ");
    if (!isValidFen(fen)) return setPasteError("Position impossible à jouer : il faut un roi de chaque côté, et au moins un coup légal.");
    freshBoard();
    analysisTree.current = new GameTree(fen);
    setOrientation(fen.split(" ")[1] === "b" ? "black" : "white");
    bumpTree();
    leaveAnalysisHome();
  };
  const analysable = games.filter((g) => !g.inProgress && !(settings.hideBotGames && g.mode === "bot"));
  const openLessons = (view: LessonsView) => {
    setLessonsStart(view);
    navigate("lessons");
  };
  const openBots = (view: BotsView = { at: "list" }) => {
    const open = () => {
      setBotsStart(view);
      navigate("bots");
    };
    if (account) open();
    else needAccount("Tes bots sont gardés sur ton compte. Il est gratuit et sans mot de passe.", open);
  };
  const goTo = (s: ScreenMode, root = false) => {
    if (s === "puzzles") setPuzzleTheme(null);
    if (s === "lessons") setLessonsStart(null);
    if (s === "analysis" && !review) resetCoach();
    // The Analyser tab always opens on its choices; the game in progress is one of them
    if (s === "analysis") setAnalysisHome(!drill);
    navigate(s, root);
  };

  const NAV: Array<{ id: ScreenMode; label: string; icon: typeof Play }> = [
    { id: "home", label: "Jouer", icon: Swords },
    { id: "training", label: "Entraînement", icon: Target },
    { id: "analysis", label: "Analyser", icon: FlaskConical },
    { id: "games", label: "Mes parties", icon: History },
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
  // The bot's face follows the game: pleased ahead, worried behind
  const botMood = (() => {
    if (screen !== "bot_match" || !match) return "neutral" as const;
    const w = lastMatchWin.current ?? 50;
    const botWin = match.humanColor === "white" ? 100 - w : w;
    return botWin > 72 ? ("happy" as const) : botWin < 28 ? ("worried" as const) : ("neutral" as const);
  })();
  // Odilon in Maître: where his poisoned piece stands (circled while it is alive)
  const poisonSquare =
    screen === "bot_match" && match?.story?.poison && !endKey
      ? trackPiece(match.story.poison, matchTree.current.getPathToCurrent().flatMap((n) => (n.uci ? [n.uci] : [])))
      : null;
  // Grimault's rule: the story game is played in the dark until it ends
  const storyDark = screen === "bot_match" && !!match?.story?.dark && !matchResult && !endKey;
  const gameOver =
    !endKey || closedEnd === endKey
      ? null
      : screen === "bot_match" && match
        ? {
            result: matchResult,
            reason: matchEnd!,
            details: endDetails,
            badge:
              storyAccuracy && storyAccuracy.id === match.id
                ? storyAccuracy.pending
                  ? `Étoile bonus : précision en cours de calcul (il faut ${storyAccuracy.min} %)…`
                  : storyAccuracy.value !== null
                    ? `Ta précision : ${Math.round(storyAccuracy.value)} % ${storyAccuracy.value >= storyAccuracy.min ? "· étoile bonus gagnée !" : `· il fallait ${storyAccuracy.min} %`}`
                    : storyAccuracy.fallback
                      ? "Précision impossible à mesurer : étoile bonus donnée pour une victoire rapide"
                      : "Précision impossible à mesurer pour le moment"
                : undefined,
            onAnalyze: () =>
              void openReview(matchTree.current.toPgn(), games.find((g) => g.id === match.id)),
            onNew: () => navigate(match.story ? "story" : "home"),
            ...(match.story ? { newLabel: "Retour à l'histoire" } : {}),
            onClose: () => setClosedEnd(endKey),
            rematch: match.story
              ? { label: "Rejouer le niveau", run: () => startMatch("white", { story: match.story }) }
              : { label: "Revanche", run: () => startMatch(opposite(match.humanColor), { made: match.made ?? null, counts: match.counts !== false }) },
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
                  : `${room.winner && room.winner !== "draw" ? `Victoire des ${sideLabel(room.winner)}, ` : ""}${endReason(room.reason, room.variant) ?? "fin"}`,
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

  // An update is required only below the server's minimum; and then it waits for the end of a
  // puzzle, a game, a lesson or a story level before taking the screen
  const mustUpdate = health && isOlderVersion(APP_VERSION, health.minAppVersion ?? health.version) ? (health.serverVersion ?? health.version) : null;
  const busy = (["bot_match", "multiplayer_match", "bots", "puzzles", "lessons", "story", "analysis", "chesscom_scanner"] as ScreenMode[]).includes(screen);
  const updateRequired = mustUpdate && !busy ? mustUpdate : null;
  /** A newer server that does not require it: offered on the home screen, never forced */
  const newerServer = health && isOlderVersion(APP_VERSION, health.serverVersion ?? health.version) ? (health.serverVersion ?? health.version) : null;
  /** Served by the website under /app/ (not the installed app, not the dev preview) */
  const webVersion = !isDesktop && window.location.pathname.startsWith("/app");
  const [avatarMenu, setAvatarMenu] = useState(false);

  // ------------------------------------------------------------- Custom modes
  const saveMode = (kind: CustomMode["kind"], name: string) =>
    update({ customModes: [...settings.customModes, newMode(kind, name, settings)] });
  const [launching, setLaunching] = useState<CustomMode | null>(null);
  /** Applies the mode's rules, then starts once the settings hold them */
  const launchMode = (m: CustomMode) => {
    update({
      // Modes made before the workshop say nothing about it
      ...(m.kind === "bot" ? { botMade: null } : {}),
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
  // Sign-in offer on arrival: once "Quoi de neuf" is out of the way, home screen only
  // ---------------------------------------------------------- Guided tour
  const [tour, setTour] = useState(false);
  const [tourOffer, setTourOffer] = useState(false);
  const tourOffered = useRef(false);
  /** The arrival window is the welcome one (tour + account) for players without an account */
  const [welcome, setWelcome] = useState(false);
  /** Signed in from the welcome window: the tour is offered once back */
  const tourAfterLogin = useRef(false);
  useEffect(() => {
    // Once per launch, on the home screen, after "Quoi de neuf"; it replaces the sign-in window
    if (tourOffered.current || tour || news || updateRequired || unread || screen !== "home" || !shouldOfferTour()) return;
    if (window.location.hash.startsWith("#auth=")) return;
    loginPromptShown.current = true;
    // Marked as offered only once shown: a refresh of the account in between restarts the wait
    const t = setTimeout(() => {
      tourOffered.current = true;
      setWelcome(!accountRef.current && shouldPromptLogin());
      setTourOffer(true);
    }, 900);
    return () => clearTimeout(t);
  }, [tour, news, updateRequired, unread, screen, account]);
  /** The tour's practice game: started once, thrown away at the end */
  const demoActive = useRef(false);
  const startDemo = () => {
    demoActive.current = true;
    startMatch("white", { demo: true });
  };
  const exitDemo = () => {
    if (!demoActive.current) return;
    demoActive.current = false;
    hasMatch.current = false;
    setMatch(null);
    setMatchEnd(null);
    setBotBubble(null);
    matchTree.current = new GameTree();
    bumpTree();
  };
  const startTour = () => {
    setTourOffer(false);
    // Never two windows in one launch: the tour itself ends on the account
    loginPromptShown.current = true;
    setFriendsOpen(false);
    goTo("home");
    setTour(true);
  };
  const tourSteps: TourStep[] = [
    {
      title: "Bienvenue sur GambitLab",
      text: "Voici les endroits importants de l'app, un par un. Le cadre orange montre de quoi on parle. Tu peux arrêter à tout moment avec la croix.",
    },
    {
      title: "Partie rapide",
      text: "Un clic pour relancer une partie contre le bot avec tes derniers réglages. « Changer l'adversaire » descend aux réglages du bot.",
      target: '[data-tour="quick-play"]',
      before: () => goTo("home"),
    },
    {
      title: "Jouer contre un bot",
      text: "Choisis sa force en Elo, son style de jeu, la cadence et ta couleur, puis « Jouer ». « Plus de réglages » ajoute les indices, la reprise de coup, le coach ou une position de départ à toi.",
      target: '[data-tour="bot"]',
      before: () => {
        exitDemo();
        goTo("home");
      },
    },
    {
      title: "Essaie : une partie pour de faux",
      text: "Une vraie partie contre le bot, sauf qu'elle ne compte pas et n'est pas enregistrée. Tu as les Blancs : joue ton premier coup en glissant une pièce.",
      target: ".cg-wrap",
      before: () => {
        if (!demoActive.current) startDemo();
      },
      waitFor: () => matchTree.current.root.children.length > 0,
      waitText: "En attente de ton coup...",
    },
    {
      title: "Le bot te répond",
      text: "Il joue, puis te dit ce qu'il voit : une menace sur ta dame, une pièce non défendue, un échec... Ce bandeau se règle dans Paramètres, onglet Partie.",
      target: '[data-tour="bot-band"]',
      before: () => {
        if (!demoActive.current) startDemo();
      },
      waitFor: () => matchTree.current.current.ply >= 2,
      waitText: "Le bot réfléchit...",
      // The player reads the bot's line before going on
      manual: true,
    },
    {
      title: "Demande un indice",
      text: "Bloqué ? « Un indice » entoure la pièce à jouer ; un deuxième clic montre le coup en flèche. À essayer maintenant.",
      target: '[data-tour="hint"] button',
      before: () => {
        if (!demoActive.current) startDemo();
      },
      waitFor: () => hintStageRef.current > 0,
      waitText: "Clique sur « Un indice »...",
    },
    {
      title: "Quelques gestes utiles",
      text: "Tu peux jouer pendant le tour du bot : ton coup part dès qu'il a joué (coup en avance). Clic droit et glisser pour dessiner une flèche, clic molette pour les effacer.",
      target: ".cg-wrap",
    },
    {
      title: "Jouer avec un ami",
      text: "« Créer une salle » donne un code à 4 chiffres à envoyer à ton ami. Pour rejoindre la salle d'un ami, entre son code dans « Rejoindre » : pas besoin de compte pour ça.",
      target: '[data-tour="friend"]',
      before: () => {
        exitDemo();
        goTo("home");
      },
    },
    {
      title: "Tes dernières parties",
      text: "Un clic sur une partie ouvre son résumé : ton niveau joué, tes meilleurs moments, et tes erreurs à rejouer comme des exercices.",
      target: '[data-tour="recent"]',
    },
    {
      title: "Des idées de modes",
      text: "Des variantes connues pour changer : Chess960, Révolte paysanne, parties à avantage... Contre le bot ou avec un ami, et tu peux les garder dans « Mes modes ».",
      target: '[data-tour="ideas"] > div:first-child',
    },
    {
      title: "Analyser",
      text: "Ici, tu revois une partie avec Stockfish, tu ouvres un PGN, ou tu explores un plateau libre.",
      target: '[data-tour="analysis-home"]',
      before: () => goTo("analysis"),
    },
    {
      title: "L'échiquier d'analyse",
      text: "Ici, tu bouges les pièces des deux camps et Stockfish juge chaque coup, avec une marque sur la pièce. Dès le premier coup, des onglets apparaissent à droite : Coups (la liste et tes variantes), Coach (pose une question), Moteur (les meilleurs coups des deux camps).",
      target: ".cg-wrap",
      before: () => {
        goTo("analysis");
        freshBoard();
        leaveAnalysisHome();
      },
    },
    {
      title: "Mes parties",
      text: "Tout ton historique : parties contre le bot, entre amis, importées ou venues de Chess.com. « Ouvertures » montre celles qui te réussissent, et le cours de chacune.",
      target: '[data-nav="games"]',
      before: () => goTo("games"),
    },
    {
      title: "L'entraînement",
      text: "Pour progresser : ce qu'il y a à revoir aujourd'hui, l'histoire du domaine, les cours de Maître Aurèle, les problèmes, et « Mes points faibles », qui tire des exercices de tes parties Chess.com.",
      target: '[data-nav="training"]',
      before: () => goTo("training"),
    },
    {
      title: "Tes amis",
      text: "Ajoute des amis avec leur code, écris-leur et invite-les à jouer. Le chiffre orange compte ce qui t'attend.",
      target: 'header button[title="Amis"]',
      before: () => goTo("home"),
    },
    {
      title: "Ton menu",
      text: "Ton avatar ouvre ton menu : ta page, ton profil et ton compte, les paramètres, le son, et l'aide (un guide illustré par fonctionnalité, et cette visite à relancer quand tu veux).",
      target: '[data-tour="avatar"]',
    },
    {
      title: "Ton profil et ton compte",
      text: account
        ? "Ton profil : pseudo, avatar, compte Chess.com et tes appareils."
        : "Ton profil : pseudo, avatar, compte Chess.com. C'est aussi là que tu crées ton compte gratuit, sans mot de passe : il faut un compte pour le coach IA, l'entraînement, créer une salle et avoir des amis.",
      target: '[data-tour="avatar"]',
      ...(account
        ? {}
        : {
            action: {
              label: "Créer mon compte",
              run: () => {
                setTour(false);
                setLoginPrompt(true);
              },
            },
          }),
    },
    {
      title: "À toi de jouer !",
      text: "C'est fini. Lance ta première partie, ou ouvre l'aide depuis ton menu (ton avatar) pour aller plus loin.",
      before: () => goTo("home"),
    },
  ];
  const [loginPrompt, setLoginPrompt] = useState(false);
  const loginPromptShown = useRef(false);
  useEffect(() => {
    if (loginPromptShown.current || account || news || updateRequired || screen !== "home") return;
    if (unread || window.location.hash.startsWith("#auth=") || !shouldPromptLogin()) return;
    // The arrival window (welcome or tour) replaces this one for the launch
    if (tourOffer || tour) return;
    loginPromptShown.current = true;
    const t = setTimeout(() => setLoginPrompt(true), 800);
    return () => clearTimeout(t);
  }, [account, news, updateRequired, screen, unread, tourOffer, tour]);
  // ------------------------------------------------------------------ Friends
  const [social, setSocial] = useState<SocialState | null>(null);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const activity: Activity =
    screen === "bot_match" ? "bot" : screen === "multiplayer_match" ? "room" : screen === "analysis" ? "analysis" : "home";
  const activityRef = useRef(activity);
  activityRef.current = activity;
  useEffect(() => {
    if (!account) {
      setSocial(null);
      return;
    }
    let stop = false;
    // Presence and news in one call; faster while the panel is open
    const tick = () =>
      void ping(serverUrl, activityRef.current).then(
        (st) => !stop && setSocial(st),
        () => {},
      );
    tick();
    const id = setInterval(tick, friendsOpen ? 5000 : 15000);
    return () => {
      stop = true;
      clearInterval(id);
    };
  }, [account, serverUrl, friendsOpen]);
  // Something new from friends while the app is in the background: a system notification
  const prevSocial = useRef<SocialState | null>(null);
  useEffect(() => {
    const before = prevSocial.current;
    prevSocial.current = social;
    if (!social || !before) return;
    if (!appInBackground()) {
      // In the app: a small card for a new message, unless the conversation panel is open
      if (friendsOpen) return;
      const f = social.friends.find((x) => x.unread > (before.friends.find((y) => y.id === x.id)?.unread ?? 0));
      if (f) setMsgToast({ id: f.id, name: f.name, avatar: f.avatar, color: f.color, photo: f.photo, count: f.unread });
      return;
    }
    for (const f of social.friends) {
      const was = before.friends.find((x) => x.id === f.id)?.unread ?? 0;
      if (f.unread > was) void notify(`Message de ${f.name}`, f.unread - was > 1 ? `${f.unread - was} nouveaux messages` : "Nouveau message");
    }
    for (const i of social.invites) {
      if (!before.invites.some((x) => x.id === i.id)) void notify(`${i.from.name} t'invite à jouer`, i.modeName ? `Mode ${i.modeName}` : `Salle ${i.roomCode}`);
    }
    for (const i of social.botInvites ?? []) {
      if (!before.botInvites?.some((x) => x.id === i.id)) void notify(`${i.from} t'envoie son bot`, `${i.bot.name}, niveau ${levelOf(i.bot.xp)}`);
    }
    for (const p of social.incoming) {
      if (!before.incoming.some((x) => x.id === p.id)) void notify("Demande d'ami", `${p.name} veut être ton ami`);
    }
  }, [social]);
  const socialBadge = social
    ? social.incoming.length + social.invites.length + (social.botInvites?.length ?? 0) + social.friends.reduce((n, f) => n + f.unread, 0)
    : 0;
  const [msgToast, setMsgToast] = useState<{ id: string; name: string; avatar: string; color: string; photo?: string | null; count: number } | null>(null);
  const [chatTarget, setChatTarget] = useState<string | null>(null);
  useEffect(() => {
    if (!msgToast) return;
    const t = setTimeout(() => setMsgToast(null), 7000);
    return () => clearTimeout(t);
  }, [msgToast]);
  // Unread count on the window and the taskbar; it flashes only when the number goes up
  const lastBadge = useRef(0);
  useEffect(() => {
    void showUnread(socialBadge, socialBadge > lastBadge.current && appInBackground());
    lastBadge.current = socialBadge;
  }, [socialBadge]);
  // What friends see: pseudo and avatar follow the profile
  useEffect(() => {
    if (!account) return;
    const t = setTimeout(() => {
      void authed(serverUrl, "/api/me", {
        method: "PATCH",
        body: JSON.stringify({ avatar: settings.avatar, color: settings.avatarColor }),
      }).catch(() => {});
    }, 1500);
    return () => clearTimeout(t);
  }, [account?.id, serverUrl, settings.avatar, settings.avatarColor]);
  // Signed in, the pseudo is the account's (changed only through the pseudo editor)
  useEffect(() => {
    if (account && account.name && settings.name !== account.name) update({ name: account.name });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account?.name, settings.name]);
  /** Friend to invite as soon as the room exists */
  const inviting = useRef<SocialFriend | null>(null);
  const [inviteNotice, setInviteNotice] = useState<string | null>(null);
  const inviteFriend = (f: SocialFriend) => {
    setFriendsOpen(false);
    if (room && room.status === "waiting" && screen === "multiplayer_match") {
      void sendInvite(serverUrl, f.id, room.roomCode).then(
        () => setInviteNotice(`Invitation envoyée à ${f.name}.`),
        (err) => setInviteNotice(err instanceof Error ? err.message : String(err)),
      );
      return;
    }
    // Otherwise choose the rules first, then the room is created and the invite sent
    setChallenge(f);
  };
  const [challenge, setChallenge] = useState<SocialFriend | null>(null);
  /** An invite answered from a toast, the friends list or the conversation */
  const answerInvite = (inv: { id: string; roomCode: string }, join: boolean) => {
    setSocial((st) =>
      st
        ? {
            ...st,
            invites: st.invites.filter((x) => x.id !== inv.id),
            friends: st.friends.map((f) => (f.invite?.id === inv.id ? { ...f, invite: undefined } : f)),
          }
        : st,
    );
    void dismissInvite(serverUrl, inv.id).catch(() => {});
    if (!join) return;
    setFriendsOpen(false);
    setChatTarget(null);
    joinRoom(inv.roomCode);
  };
  const inGame = room?.status === "active" || room?.status === "waiting" || (screen === "bot_match" && !matchEnd);
  const [botInviteError, setBotInviteError] = useState<string | null>(null);
  const answerBotInvite = (inv: BotInvite, play: boolean) => {
    setBotInviteError(null);
    setSocial((st) => st && { ...st, botInvites: st.botInvites?.filter((x) => x.id !== inv.id) });
    // Played once it is taken: a bot kept private is only open to who took it
    void answerBot(serverUrl, inv.id, play).then(
      () => play && (setFriendsOpen(false), setChatTarget(null), startMatch("random", { fen: INITIAL_FEN, made: refOf(inv.bot), counts: inv.counts })),
      (e: unknown) => {
        // Still there: it can be answered again
        setSocial((st) => st && { ...st, botInvites: [inv, ...(st.botInvites ?? []).filter((x) => x.id !== inv.id)] });
        setBotInviteError(e instanceof Error ? e.message : "Le serveur n'a pas répondu. Réessaie.");
      },
    );
  };
  const sendChallenge = () => {
    const f = challenge;
    if (!f) return;
    setChallenge(null);
    inviting.current = f;
    setInviteNotice(null);
    createRoom();
  };
  /** Friends to invite into the waiting room, online ones first */
  const invitable = (social?.friends ?? [])
    .slice()
    .sort((a, b) => (a.status === "online" ? 0 : a.status === "playing" ? 1 : 2) - (b.status === "online" ? 0 : b.status === "playing" ? 1 : 2));
  const [invitedHere, setInvitedHere] = useState<string[]>([]);
  useEffect(() => {
    const f = inviting.current;
    if (!f || !room?.roomCode) return;
    inviting.current = null;
    void sendInvite(serverUrl, f.id, room.roomCode).then(
      () => setInviteNotice(`Invitation envoyée à ${f.name}. La partie commence dès que ${f.name} rejoint la salle.`),
      (err) => setInviteNotice(err instanceof Error ? err.message : String(err)),
    );
  }, [room?.roomCode, serverUrl]);

  const closeNews = () => {
    setNews(null);
    markSeen();
    setSeenVersion(APP_VERSION);
  };

  const friendsPanel = friendsOpen ? (
        <FriendsPanel
          docked={!phone}
          openChat={chatTarget}
          onAnswerInvite={answerInvite}
          onBot={answerBotInvite}
          botError={botInviteError}
          inGame={inGame}
          onProfile={(f) =>
            void fetchFriendProfile(serverUrl, f.id).then(
              (p) => {
                // Docked beside the page, the panel can stay open
                if (phone) {
                  setFriendsOpen(false);
                  setChatTarget(null);
                }
                showPlayer({
                  name: p.name,
                  tag: p.tag,
                  profile: p.profile,
                  insights: p.insights ?? null,
                  puzzles: p.puzzles ?? null,
                  story: p.story ?? null,
                  games: p.games?.map((g) => sharedToRecord(f.id, g)),
                  gamesNote: p.gamesHidden ? `${p.name} préfère garder ses parties pour lui.` : p.games ? undefined : "Ses parties ne sont pas encore enregistrées sur son compte.",
                });
              },
              (err) => setInviteNotice(err instanceof Error ? err.message : String(err)),
            )
          }
          serverUrl={serverUrl}
          signedIn={Boolean(account)}
          state={social}
          onState={setSocial}
          onClose={() => {
            setFriendsOpen(false);
            setChatTarget(null);
          }}
          onSignIn={() => {
            setFriendsOpen(false);
            setLoginPrompt(true);
          }}
          onInvite={inviteFriend}
        />
  ) : null;

  return (
    <div
      className={`app-shell flex flex-col text-zinc-100 ${friendsOpen && !phone ? "friends-docked" : ""} ${settings.pieceSet === "classic" ? "" : `pieces-${settings.pieceSet}`} ${phone ? "is-phone" : ""}`}
    >
      {updateRequired && <UpdateRequired serverVersion={updateRequired} serverUrl={serverUrl} />}
      {mustUpdate && busy && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[90] rounded-xl border border-amber-500/40 bg-zinc-900/95 px-4 py-2 text-sm text-amber-200 shadow-xl max-w-[92vw] text-center">
          Une mise à jour est nécessaire : elle te sera proposée dès que tu auras fini.
        </div>
      )}
      {phone && friendsPanel}
      {msgToast && !friendsOpen && !updateRequired && (
        <button
          type="button"
          onClick={() => {
            setChatTarget(msgToast.id);
            setMsgToast(null);
            setFriendsOpen(true);
          }}
          className="fixed z-[60] top-16 right-3 w-72 text-left rounded-2xl bg-zinc-900 border border-sky-500/40 shadow-2xl p-3 flex items-center gap-2.5 hover:border-sky-400 transition"
        >
          <Avatar avatar={msgToast.avatar} color={msgToast.color} photo={msgToast.photo} size="w-9 h-9" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-white truncate">
              <strong>{msgToast.name}</strong> t'a écrit
            </span>
            <span className="block text-xs text-zinc-400">
              {msgToast.count > 1 ? `${msgToast.count} messages non lus` : "Nouveau message"} · clique pour répondre
            </span>
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shrink-0" />
        </button>
      )}
      {social && !updateRequired && (
        <InviteToasts
          invites={social.invites}
          onDecline={(i) => {
            setSocial({ ...social, invites: social.invites.filter((x) => x.id !== i.id) });
            void dismissInvite(serverUrl, i.id).catch(() => {});
          }}
          onJoin={(i) => answerInvite(i, true)}
          // A bot can wait: not in the middle of a game, and only once on screen
          bots={inGame || friendsOpen ? [] : (social.botInvites ?? [])}
          onBot={answerBotInvite}
          botError={botInviteError}
        />
      )}
      {challenge && (
        <div className="fixed inset-0 z-[70] bg-black/60 grid place-items-center p-4" role="dialog" aria-label={`Défier ${challenge.name}`} onClick={() => setChallenge(null)}>
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl p-5 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <Avatar avatar={challenge.avatar} color={challenge.color} photo={challenge.photo} size="w-10 h-10" />
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold text-white truncate">Défier {challenge.name}</h2>
                <p className="text-xs text-zinc-400">Choisis les règles : la salle se crée et {challenge.name} reçoit l'invitation.</p>
              </div>
              <button type="button" title="Fermer" onClick={() => setChallenge(null)} className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            {settings.customModes.some((m) => m.kind === "multiplayer") && (
              <div className="space-y-1.5">
                <p className="text-xs text-zinc-400">Un de tes modes</p>
                <div className="flex flex-wrap gap-1.5">
                  {settings.customModes
                    .filter((m) => m.kind === "multiplayer")
                    .map((m) => (
                      <button key={m.id} type="button" onClick={() => update({ ...m.rules })} className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200">
                        {m.name}
                      </button>
                    ))}
                </div>
              </div>
            )}
            <MatchOptions
              value={{ minutes: settings.mpMinutes, increment: settings.mpIncrement, color: settings.mpColor, fen: settings.mpFen }}
              boardTheme={settings.boardTheme}
              onChange={(p) =>
                update({
                  ...(p.minutes !== undefined && { mpMinutes: p.minutes }),
                  ...(p.increment !== undefined && { mpIncrement: p.increment }),
                  ...(p.color !== undefined && { mpColor: p.color }),
                  ...(p.fen !== undefined && { mpFen: p.fen }),
                })
              }
            />
            <Btn kind="primary" className="w-full !py-3" disabled={!isValidFen(settings.mpFen)} onClick={sendChallenge}>
              <Swords className="w-4 h-4" /> Envoyer le défi
            </Btn>
          </div>
        </div>
      )}
      {tourOffer && !updateRequired && (
        <TourOffer
          onStart={() => {
            rememberTour({ done: true });
            startTour();
          }}
          onLater={() => {
            rememberTour({ laterAt: Date.now() });
            setTourOffer(false);
          }}
          onAccount={
            welcome
              ? () => {
                  setTourOffer(false);
                  tourAfterLogin.current = true;
                  setLoginPrompt(true);
                }
              : undefined
          }
          onNever={() => {
            rememberTour({ done: true });
            setTourOffer(false);
          }}
        />
      )}
      {tour && (
        <Tour
          steps={tourSteps}
          onClose={() => {
            setTour(false);
            // Never leave the practice game behind
            if (demoActive.current) {
              exitDemo();
              goTo("home");
            }
          }}
        />
      )}
      {accountGate && !updateRequired && (
        <LoginPrompt
          serverUrl={serverUrl}
          name={settings.name}
          reason={accountGate.reason}
          onClose={() => setAccountGate(null)}
          onSignedIn={(a) => {
            const then = accountGate.then;
            accountRef.current = a;
            setAccount(a);
            setAccountGate(null);
            then();
          }}
        />
      )}
      {loginPrompt && !account && !updateRequired && (
        <LoginPrompt
          serverUrl={serverUrl}
          name={settings.name}
          onClose={() => setLoginPrompt(false)}
          onSignedIn={(a) => {
            setLoginPrompt(false);
            setAccount(a);
            // Came from the welcome window: now the tour
            if (tourAfterLogin.current && shouldOfferTour()) {
              tourAfterLogin.current = false;
              setWelcome(false);
              setTourOffer(true);
            }
          }}
        />
      )}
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

      <header className="app-header border-b border-white/10 bg-zinc-950/80 px-3 lg:px-6 flex items-center gap-2 shrink-0 z-20">
        {(depth > 0 || (screen === "analysis" && !analysisHome)) && (
          <button
            type="button"
            onClick={() => {
              // From the board of a free analysis: back to the Analyser choices, never stuck on one game
              if (screen === "analysis" && !analysisHome && !drill && prevScreen.current !== "game_summary" && prevScreen.current !== "games") {
                setAnalysisHome(true);
                return;
              }
              goBack();
            }}
            title={depth > 0 ? "Revenir à l'écran précédent" : "Revenir à l'accueil"}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-sm text-zinc-200 bg-zinc-800 hover:bg-zinc-700 transition"
          >
            <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Retour</span>
          </button>
        )}
        <button
          type="button"
          title={webVersion ? "Retour au site GambitLab" : "Accueil"}
          // The web version lives under the site: its logo leads back to the site, as on any website
          onClick={() => (webVersion ? window.location.assign("/") : goTo("home", true))}
          className={`${screen === "home" || webVersion ? "flex" : "hidden sm:flex"} items-center gap-2 sm:mr-2`}
        >
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="w-8 h-8" />
          <span className="hidden lg:inline font-display text-lg text-white">
            Gambit<span className="text-amber-500">Lab</span>
          </span>
        </button>
        <nav className="hidden sm:flex gap-1">
          {NAV.map(({ id, label, icon: Icon }) => {
            const active =
              screen === id ||
              (id === "home" && (screen === "bot_match" || screen === "multiplayer_match")) ||
              (id === "training" && (screen === "chesscom_scanner" || screen === "puzzles" || screen === "lessons" || screen === "story" || screen === "bots"));
            return (
              <button
                key={id}
                type="button"
                title={label}
                data-nav={id}
                onClick={() => goTo(id, true)}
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
            className="!p-2 relative"
            title="Amis"
            aria-pressed={friendsOpen}
            onClick={() => {
              if (friendsOpen) {
                setFriendsOpen(false);
                setChatTarget(null);
                return;
              }
              setFriendsOpen(true);
              // Asked from a click: notifications when the app is in the background
              if (account) void askNotifyPermission();
            }}
          >
            <Users className="w-4 h-4" />
            {socialBadge > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                {socialBadge}
              </span>
            )}
          </Btn>
          <Btn kind="ghost" className="!p-2 relative" title="Nouveautés" onClick={() => setNews(unread ? "unread" : "all")}>
            <Sparkles className="w-4 h-4" />
            {unread && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400" />}
          </Btn>
          <button
            type="button"
            data-tour="avatar"
            title={account ? `Mon menu · connecté (${account.name})` : "Mon menu"}
            aria-haspopup="menu"
            aria-expanded={avatarMenu}
            onClick={() => setAvatarMenu((v) => !v)}
            className="relative"
          >
            <TitleAura id={account?.title} small>
              <Avatar avatar={settings.avatar} color={settings.avatarColor} photo={account?.photo} size="w-8 h-8" />
            </TitleAura>
            {account && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-zinc-950" />
            )}
          </button>
        </div>
      </header>
      {avatarMenu && (
        <AvatarMenu
          name={myName}
          signedIn={Boolean(account)}
          muted={settings.muted}
          webVersion={webVersion}
          onClose={() => setAvatarMenu(false)}
          onMyPage={() => showMyPage()}
          onSettings={() => (setSettingsTab("Échiquier"), goTo("settings"))}
          onHelp={() => goTo("help")}
          onToggleSound={() => update({ muted: !settings.muted })}
        />
      )}

      <div className="flex-1 min-h-0 flex">
      <div ref={scrollRef} className="app-scroll flex-1 min-h-0 min-w-0">
      {screen === "home" && (
        <main className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 lg:py-8 space-y-6">
          <UpdateBanner serverUrl={serverUrl} />
          {/* The web version: a newer one only needs a reload, offered here, never forced */}
          {webVersion && newerServer && !updateRequired && (
            <div className="rounded-2xl border border-amber-500/40 bg-zinc-900/80 p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm">
                <b className="text-amber-300">Version {newerServer} disponible.</b> <span className="text-zinc-300">Recharge la page quand tu veux pour en profiter.</span>
              </p>
              <Btn kind="primary" onClick={() => window.location.reload()}>
                Recharger
              </Btn>
            </div>
          )}
          {/* Hello and the player's numbers in one line */}
          <section data-tour="home-hello" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button type="button" title="Ma page" onClick={() => showMyPage()} className="hidden sm:block shrink-0">
              <Avatar avatar={settings.avatar} color={settings.avatarColor} photo={account?.photo} size="w-12 h-12" />
            </button>
            <h1 className="font-display text-3xl lg:text-4xl text-white">
              {new Date().getHours() >= 18 || new Date().getHours() < 5 ? "Bonsoir" : "Bonjour"}, {myName}
            </h1>
            <p className="text-sm text-zinc-400 sm:ml-auto tabular-nums">
              {stats.games === 0
                ? "Ta première partie t'attend."
                : [
                    `${stats.games} partie${stats.games > 1 ? "s" : ""}`,
                    `${Math.round(((stats.wins + stats.draws / 2) / stats.games) * 100)} % des points`,
                    ccGames ? `dont ${ccGames} sur Chess.com` : null,
                    settings.chesscom?.ratings.rapid ? `rapide Chess.com ${settings.chesscom.ratings.rapid}` : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
            </p>
          </section>

          {/* Quick play (last settings) and the game in progress */}
          <section className={`grid gap-4 grid-cols-[minmax(0,1fr)] ${resumable.length ? "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" : ""}`}>
            <div data-tour="quick-play" className="rounded-3xl bg-zinc-50 text-zinc-950 p-5 sm:p-6 flex flex-row-reverse sm:flex-row items-center gap-4 sm:gap-6">
              <div className="flex-1 min-w-0 space-y-3">
                <h2 className="font-display text-xl sm:text-2xl xl:text-3xl leading-tight !text-zinc-950 break-words">
                  {myBot ? `${myBot.name}, niveau ${myBot.level}` : botLabel(settings.botPlaystyle, settings.botElo)}
                </h2>
                <p className="text-sm sm:text-base text-zinc-700">
                  {settings.botMinutes === 0 ? "Sans pendule" : `${settings.botMinutes} min + ${settings.botIncrement} s`}
                  {" · "}
                  {settings.botColor === "random" ? "couleur au hasard" : settings.botColor === "white" ? "avec les blancs" : "avec les noirs"}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => startMatch(settings.botColor)}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold"
                  >
                    <Play className="w-5 h-5" /> Jouer
                  </button>
                  <button
                    type="button"
                    onClick={() => document.querySelector('[data-tour="bot"]')?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="px-4 py-3 rounded-xl border-2 border-zinc-950 text-zinc-950 font-semibold hover:bg-zinc-950 hover:text-white transition"
                  >
                    Changer l'adversaire
                  </button>
                </div>
              </div>
              {myBot ? (
                <BotFace look={myBot.look} mood="happy" className="w-24 sm:w-40 self-start sm:self-center" />
              ) : (
                <BotPortrait playstyle={settings.botPlaystyle} elo={settings.botElo} mood="happy" className="w-24 sm:w-40 self-start sm:self-center" />
              )}
            </div>
            {resumable.map((g) => (
              <div key={g.id} className="relative rounded-3xl border border-white/10 bg-zinc-900/80 p-5 flex items-center gap-4">
                <button type="button" onClick={() => resumeGame(g)} className="w-24 shrink-0" title="Reprendre ta partie">
                  <MiniBoard fen={finalFen(g)} theme={settings.boardTheme} flipped={g.playerColor === "black"} />
                </button>
                <div className="min-w-0 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Partie en cours</p>
                  <p className="font-semibold text-white truncate">
                    {g.whiteName} contre {g.blackName}
                  </p>
                  {g.openingName && <p className="text-sm text-zinc-400 truncate">{g.openingName}</p>}
                  <div className="flex flex-wrap gap-2">
                    <Btn onClick={() => resumeGame(g)}>
                      <Play className="w-4 h-4" /> Reprendre
                    </Btn>
                    <button
                      type="button"
                      title="Abandonner cette partie (comptée comme perdue)"
                      aria-label="Abandonner cette partie"
                      onClick={() => {
                        if (settings.confirmResign && !window.confirm("Abandonner cette partie ? Elle comptera comme perdue.")) return;
                        upsertGame(forfeit(g));
                      }}
                      className="px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-zinc-800"
                    >
                      Abandonner
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <TodayStrip games={games} theme={settings.boardTheme} onOpen={openLessons} />

          <div className="grid lg:grid-cols-2 gap-5 items-start">
            <Card className="space-y-4" tour="bot">
              <h2 className="flex items-center gap-2 font-display text-2xl text-white">
                <Bot className="w-6 h-6 text-amber-400" /> Contre un bot
              </h2>
              {!myBot && (
                <label className="block">
                  <span className="flex justify-between text-sm text-zinc-300 mb-1">
                    Force <strong className="text-amber-400">{settings.botElo} Elo</strong>
                  </span>
                  <Slider label="Force du bot" min={400} max={3000} step={50} value={settings.botElo} onChange={(botElo) => update({ botElo })} />
                </label>
              )}
              <BotPicker
                playstyle={settings.botPlaystyle}
                elo={settings.botElo}
                level={getTrainingLevel().set ? getTrainingLevel().r : 1200}
                onPick={(p) => update({ ...p, botMade: null })}
                made={myBot}
                serverUrl={account ? serverUrl : null}
                onMade={(b) => update({ botMade: b })}
                onWorkshop={openBots}
                counts={settings.botCounts !== false}
                onCounts={(botCounts) => update({ botCounts })}
                human={health?.maiaAvailable ? !!settings.botHuman : null}
                onHuman={(botHuman) => update({ botHuman })}
              />
              <MatchOptions
                value={{
                  minutes: settings.botMinutes,
                  increment: settings.botIncrement,
                  color: settings.botColor,
                  fen: settings.botFen,
                }}
                boardTheme={settings.boardTheme}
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
                kind="ivory"
                className="w-full !py-3.5 !text-base"
                disabled={!isValidFen(settings.botFen)}
                onClick={() => startMatch(settings.botColor)}
              >
                <Play className="w-5 h-5" /> Jouer
              </Btn>
              <SaveMode onSave={(name) => saveMode("bot", name)} />
            </Card>

            <div className="space-y-5 min-w-0">
            <Card className="space-y-4" tour="friend">
              <h2 className="flex items-center gap-2 font-display text-2xl text-white">
                <Users className="w-6 h-6 text-emerald-400" /> Avec un ami
              </h2>
              {(() => {
                const around = (social?.friends ?? []).filter((f) => f.status !== "offline").slice(0, 4);
                if (!around.length) return null;
                return (
                  <div className="space-y-2" data-tour="friends-online">
                    <p className="text-sm text-zinc-300">Tes amis en ligne</p>
                    {around.map((f) => (
                      <div key={f.id} className="flex items-center gap-3 rounded-xl bg-zinc-950/60 border border-white/5 px-3 py-2">
                        <Avatar avatar={f.avatar} color={f.color} photo={f.photo} size="w-8 h-8" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-white truncate">{f.name}</span>
                          <span className="block text-xs text-zinc-400">{f.status === "playing" ? "En partie" : "Disponible"}</span>
                        </span>
                        <button
                          type="button"
                          disabled={f.status === "playing"}
                          onClick={() => inviteFriend(f)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 text-amber-300 text-sm font-semibold hover:bg-amber-500/25 disabled:opacity-40"
                        >
                          Défier
                        </button>
                      </div>
                    ))}
                  </div>
                );
              })()}
              <MatchOptions
                value={{
                  minutes: settings.mpMinutes,
                  increment: settings.mpIncrement,
                  color: settings.mpColor,
                  fen: settings.mpFen,
                }}
                boardTheme={settings.boardTheme}
                onChange={(p) =>
                  update({
                    ...(p.minutes !== undefined && { mpMinutes: p.minutes }),
                    ...(p.increment !== undefined && { mpIncrement: p.increment }),
                    ...(p.color !== undefined && { mpColor: p.color }),
                    ...(p.fen !== undefined && { mpFen: p.fen }),
                  })
                }
              />
              <div className="space-y-1.5">
                <p className="text-sm text-zinc-300">Variante</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="radiogroup" aria-label="Variante">
                  {(Object.keys(VARIANTS) as Variant[]).map((v) => {
                    const on = (settings.mpVariant ?? "standard") === v;
                    return (
                      <button
                        key={v}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        title={VARIANTS[v].rules}
                        onClick={() => update({ mpVariant: v })}
                        className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${on ? "border-amber-500 bg-amber-500/15 text-white" : "border-white/10 text-zinc-300 hover:border-white/25"}`}
                      >
                        {VARIANTS[v].label}
                      </button>
                    );
                  })}
                </div>
                {settings.mpVariant && settings.mpVariant !== "standard" && (
                  <p className="text-xs text-amber-200/80">{VARIANTS[settings.mpVariant].rules} La position de départ choisie plus haut est ignorée.</p>
                )}
              </div>
              <Btn
                kind="ivory"
                className="w-full !py-3.5 !text-base"
                disabled={(!settings.mpVariant || settings.mpVariant === "standard") && !isValidFen(settings.mpFen)}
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
              {roomPreview && (
                <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-3 text-sm space-y-1" aria-live="polite">
                  {"error" in roomPreview ? (
                    <p className="text-red-300">{roomPreview.error}</p>
                  ) : (
                    <>
                      <p className="text-white font-semibold">
                        Salle {roomPreview.roomCode}
                        {roomPreview.modeName && <> · mode « {roomPreview.modeName} »</>}
                      </p>
                      <p className="text-zinc-300">
                        {clockLabel(roomPreview.initialSeconds / 60, roomPreview.incrementSeconds)}
                        {roomPreview.customStart ? ", position de départ personnalisée" : ""}
                      </p>
                      <p className="text-zinc-400">
                        {[roomPreview.players.white && `${roomPreview.players.white} (Blancs)`, roomPreview.players.black && `${roomPreview.players.black} (Noirs)`]
                          .filter(Boolean)
                          .join(" contre ") || "Personne pour l'instant"}
                        {roomPreview.seatFree
                          ? roomPreview.status === "waiting"
                            ? " · une place libre"
                            : ""
                          : " · complète : tu regarderas la partie"}
                      </p>
                    </>
                  )}
                </div>
              )}
            </Card>
              {wsError && <p className="text-sm text-red-300">{wsError}</p>}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2" data-tour="recent">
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
                  ["Importe tes parties", "Lie ton pseudo Chess.com depuis ta page.", () => showMyPage(true)],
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
                  title="Voir le résumé de cette partie"
                  onClick={() => void openReview(g.pgn, g, undefined, true)}
                  className="text-left rounded-2xl border border-white/10 bg-zinc-900/80 hover:border-white/25 transition-colors overflow-hidden focus-visible:-outline-offset-2"
                >
                  <span className="block [&_.mini-board]:rounded-none">
                    <MiniBoard fen={finalFen(g)} theme={settings.boardTheme} flipped={g.playerColor === "black"} />
                  </span>
                  <span className={`block h-1 ${g.playerResult === "win" ? "bg-emerald-500" : g.playerResult === "loss" ? "bg-loss-500" : g.playerResult === "draw" ? "bg-zinc-400" : "bg-amber-500"}`} />
                  <span className="block p-2.5">
                    <span className={`block text-sm font-bold ${g.playerResult === "win" ? "text-emerald-300" : g.playerResult === "loss" ? "text-loss-300" : "text-zinc-200"}`}>
                      {g.playerResult ? { win: "Victoire", loss: "Défaite", draw: "Nulle" }[g.playerResult] : g.resultLabel}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-zinc-100 min-w-0">
                      <OpponentAvatar game={g} size="w-5 h-5 text-[10px]" />
                      <span className="truncate">{g.playerColor === "black" ? g.whiteName : g.blackName}</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-zinc-400 truncate">{playedWhen(g, true)}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          <MyModes modes={settings.customModes} onLaunch={launchMode} onChange={(customModes) => update({ customModes })} />
          <ModeIdeas
            boardTheme={settings.boardTheme}
            onLaunch={(p, kind) => launchMode(presetMode(p, kind, settings))}
            onSave={(p, kind) => update({ customModes: [...settings.customModes, presetMode(p, kind, settings)] })}
          />
        </main>
      )}

      {screen === "games" && (
        <GamesScreen
          games={games}
          onReview={(g) => void openReview(g.pgn, g, undefined, true)}
          boardTheme={settings.boardTheme}
          finalFen={finalFen}
          usualElo={settings.chesscom?.ratings.rapid ?? settings.chesscom?.ratings.blitz ?? null}
          hideBots={settings.hideBotGames === true}
          onHideBots={(v) => update({ hideBotGames: v })}
          onImport={() => fileInputRef.current?.click()}
          onPlay={() => goTo("home", true)}
          onCourse={(course) => openLessons({ at: "course", course })}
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
          onOpenGameReview={(pgn, color) => void openReview(pgn, games.find((g) => g.pgn === pgn), color)}
          onPracticeBlunder={(p, list) => practiceBlunder(p, list)}
          boardTheme={settings.boardTheme}
        />
      )}

      {screen === "game_summary" && (
        <GameSummary
          review={review}
          loading={reviewLoading}
          error={reviewError}
          record={summaryRecord}
          me={orientation}
          drills={reviewDrills.map((d) => d.row)}
          san={showSan}
          boardTheme={settings.boardTheme}
          onBack={goBack}
          finalFen={summaryRecord ? finalFen(summaryRecord) : undefined}
          onRetry={summaryRecord ? () => setReviewError(null) : undefined}
          opening={
            summaryRecord && !foreignSummary ? (
              <CourseOfGame
                record={summaryRecord}
                side={orientation}
                san={showSan}
                theme={settings.boardTheme}
                onLessons={openLessons}
                onOpenPly={(ply) => {
                  goToPly(ply);
                  navigate("analysis");
                }}
              />
            ) : undefined
          }
          onOpenPly={(ply) => {
            goToPly(ply);
            navigate("analysis");
          }}
          onDrill={drillFromReview}
          onTrain={
            foreignSummary || !account
              ? undefined
              : (theme) => {
                  setPuzzleTheme(theme);
                  navigate("puzzles");
                }
          }
          avatars={
            summaryRecord
              ? {
                  me:
                    foreignSummary && playerPage ? (
                      <Avatar avatar={playerPage.profile.avatar} color={playerPage.profile.color} photo={playerPage.profile.photo} />
                    ) : (
                      myAvatar
                    ),
                  opp: <OpponentAvatar game={summaryRecord} size="w-9 h-9 text-sm" />,
                }
              : undefined
          }
          usualElo={(() => {
            if (foreignSummary) return null;
            const r = settings.chesscom?.ratings;
            return r?.rapid ? { value: r.rapid, label: "Rapide Chess.com" } : r?.blitz ? { value: r.blitz, label: "Blitz Chess.com" } : r?.bullet ? { value: r.bullet, label: "Bullet Chess.com" } : null;
          })()}
        />
      )}

      {screen === "training" && (
        <TrainingScreen
          signedIn={!!account}
          games={games}
          theme={settings.boardTheme}
          onLessonsAt={openLessons}
          onBots={() => openBots()}
          onStory={() => goTo("story")}
          onLessons={() => goTo("lessons")}
          onDiagnostic={() => goTo("chesscom_scanner")}
          onPuzzles={() => (account ? goTo("puzzles") : needAccount("Les problèmes demandent un compte, pour garder ton classement et tes séries.", () => goTo("puzzles")))}
        />
      )}

      {screen === "bots" && (
        <BotsScreen
          serverUrl={serverUrl}
          theme={settings.boardTheme}
          notation={settings.notation}
          phone={phone}
          start={botsStart}
          onPlay={(b) => {
            const made = refOf(b);
            update({ botMade: made });
            startMatch(settings.botColor, { made });
          }}
          onSaved={(b) => {
            if (settings.botMade?.id === b.id) update({ botMade: refOf(b) });
          }}
          onGone={(id) => {
            if (settings.botMade?.id === id) update({ botMade: null });
          }}
          onAnalyse={(pgn) => void openReview(pgn)}
          counts={settings.botCounts !== false}
          onCounts={(botCounts) => update({ botCounts })}
          people={social?.friends ?? null}
        />
      )}

      {screen === "help" && (
        <main className="max-w-5xl w-full mx-auto px-4 py-8 space-y-4">
          <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Aide</h1>
          <TutorialGuides
            onStartTour={() => {
              rememberTour({ done: true });
              startTour();
            }}
          />
        </main>
      )}

      {screen === "lessons" && (
        <LessonsScreen
          serverUrl={serverUrl}
          games={games}
          start={lessonsStart}
          onPlayBot={(fen, side) => startMatch(side, { fen })}
          look={{
            theme: settings.boardTheme,
            coordinates: settings.coordinates,
            showDests: settings.showDests,
            highlightLastMove: settings.highlightLastMove,
            animationMs: settings.animationMs,
            autoQueen: settings.autoQueen,
          }}
        />
      )}
      {screen === "story" && (
        <StoryScreen
          onBack={() => goTo("training", true)}
          onPlayBot={(level) => startMatch("white", { story: level })}
          look={{
            theme: settings.boardTheme,
            coordinates: settings.coordinates,
            showDests: settings.showDests,
            highlightLastMove: settings.highlightLastMove,
            animationMs: settings.animationMs,
            autoQueen: settings.autoQueen,
          }}
        />
      )}
      {screen === "puzzles" && account && (
        <PuzzlesScreen
          key={puzzleTheme ?? "all"}
          startTheme={puzzleTheme}
          serverUrl={serverUrl}
          onBack={goBack}
          look={{
            theme: settings.boardTheme,
            coordinates: settings.coordinates,
            showDests: settings.showDests,
            highlightLastMove: settings.highlightLastMove,
            animationMs: settings.animationMs,
            autoQueen: settings.autoQueen,
          }}
        />
      )}

      {screen === "player" && playerPage && (
        <PlayerPage
          {...playerPage}
          boardTheme={settings.boardTheme}
          finalFen={finalFen}
          onBack={goBack}
          onOpenGame={(g) => void openReview(g.pgn, g, undefined, true, playerPage.own === true)}
        />
      )}

      <ContextMenuHost />
      {account?.mustRename && (
        <MustRename
          serverUrl={serverUrl}
          account={account}
          onChanged={(next) => {
            setAccount({ ...account, ...next });
            update({ name: next.name });
          }}
        />
      )}
      <NewTitlePopup
        serverUrl={serverUrl}
        accountId={account?.id ?? null}
        check={titleCheck}
        avatar={<Avatar avatar={settings.avatar} color={settings.avatarColor} photo={account?.photo} size="w-20 h-20 text-2xl" />}
        onEquipped={(id) => account && setAccount({ ...account, title: id })}
      />
      {titlesOpen && account && (
        <TitlePicker serverUrl={serverUrl} onClose={() => setTitlesOpen(false)} onEquipped={(id) => setAccount({ ...account, title: id })} />
      )}
      {screen === "profile" && (
        <PlayerPage
          name={myName}
          tag={account?.tag}
          profile={myProfile}
          insights={myInsights}
          puzzles={myPuzzles}
          serverUrl={serverUrl}
          onTitles={account ? () => setTitlesOpen(true) : undefined}
          games={games.filter((g) => !g.inProgress && g.playerResult).slice(0, 30)}
          own
          onOpenings={() => {
            showOpenings();
            goTo("games");
          }}
          editing={editProfile}
          onEdit={setEditProfile}
          editor={
            <ProfileScreen
              settings={settings}
              update={update}
              games={games}
              onSync={syncChessCom}
              serverUrl={serverUrl}
              onDeviceSync={runSync}
              account={account}
              onAccountChange={setAccount}
              accountNotice={accountNotice}
            />
          }
          boardTheme={settings.boardTheme}
          finalFen={finalFen}
          onBack={goBack}
          onOpenGame={(g) => void openReview(g.pgn, g, undefined, true)}
        />
      )}

      {screen === "settings" && (
        <SettingsScreen
          key={settingsTab}
          initialTab={settingsTab}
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

      {screen === "analysis" && analysisHome && (
        <main className="max-w-5xl w-full mx-auto px-4 lg:px-6 py-6 lg:py-8 space-y-6">
          <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Analyser</h1>
          {(review || analysisTree.current.root.children.length > 0) && (
            <button
              type="button"
              onClick={leaveAnalysisHome}
              className="w-full text-left rounded-2xl border border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/15 p-4 flex items-center gap-3 transition"
            >
              <Play className="w-6 h-6 text-amber-400 shrink-0" />
              <span className="min-w-0">
                <span className="block font-semibold text-white truncate">
                  Reprendre :{" "}
                  {summaryRecord
                    ? `${summaryRecord.whiteName} contre ${summaryRecord.blackName}`
                    : review
                      ? `${review.headers.white} contre ${review.headers.black}`
                      : "ton analyse libre"}
                </span>
                <span className="block text-xs text-zinc-400">Retrouve la position où tu en étais.</span>
              </span>
            </button>
          )}
          <div className="!mt-0 sm:!mt-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]" data-tour="analysis-home">
            <button
              type="button"
              onClick={() => {
                freshBoard();
                leaveAnalysisHome();
              }}
              className="group rounded-2xl bg-zinc-50 text-zinc-950 p-4 sm:p-5 flex items-center gap-4 sm:gap-5 text-left"
            >
              <span className="w-24 sm:w-32 shrink-0">
                <MiniBoard fen={INITIAL_FEN} theme={settings.boardTheme} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-xl sm:text-2xl leading-tight group-hover:underline underline-offset-4">Plateau libre</span>
                <span className="block pt-1 text-sm text-zinc-700">Joue les coups des deux camps, Stockfish juge chacun en direct.</span>
              </span>
            </button>
            <form
              className="rounded-2xl border border-white/10 bg-zinc-900/80 p-4 sm:p-5 flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                openPasted(pgnInput);
              }}
            >
              <label className="flex-1 flex flex-col gap-2">
                <span className="font-semibold text-white">Coller une partie (PGN) ou une position (FEN)</span>
                <textarea
                  className={`${INPUT} flex-1 min-h-16 resize-none font-mono`}
                  placeholder="1. e4 e5 2. Nf3 ..."
                  spellCheck={false}
                  value={pgnInput}
                  onChange={(e) => {
                    setPgnInput(e.target.value);
                    setPasteError(null);
                  }}
                />
              </label>
              {pasteError && (
                <p role="alert" className="text-sm text-red-300">
                  {pasteError}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={!pgnInput.trim()} className="flex-1 h-11 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition disabled:bg-zinc-800 disabled:text-zinc-400 disabled:cursor-not-allowed">
                  {looksLikeFen(pgnInput) ? "Ouvrir la position" : "Analyser la partie"}
                </button>
                <Btn className="h-11" onClick={() => fileInputRef.current?.click()}>
                  <FileUp className="w-4 h-4" /> Ouvrir un .pgn
                </Btn>
              </div>
            </form>
          </div>
          <section className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <h2 className="font-display text-xl sm:text-2xl text-white">Une de tes parties</h2>
              {games.some((g) => g.mode === "bot") && (
                <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer">
                  <input type="checkbox" role="switch" className="switch" checked={settings.hideBotGames === true} onChange={(e) => update({ hideBotGames: e.target.checked })} />
                  Sans les bots
                </label>
              )}
            </div>
            {analysable.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-white/15 px-5 py-8 text-center text-sm text-zinc-300">
                {games.length ? "Aucune partie terminée à montrer avec ce réglage." : "Tes parties terminées apparaîtront ici, prêtes à être revues."}
              </p>
            ) : (
              <>
                <div className="divide-y divide-white/10">
                  {analysable.slice(0, 8).map((g) => (
                    <GameRow key={g.id} game={g} theme={settings.boardTheme} fen={finalFen(g)} onOpen={(x) => void openReview(x.pgn, x)} />
                  ))}
                </div>
                <Btn onClick={() => goTo("games")}>Toutes mes parties</Btn>
              </>
            )}
          </section>
        </main>
      )}

      {roomFailed && (
        <main className="max-w-md w-full mx-auto px-4 py-16">
          <Card className="space-y-3 text-center">
            <Users className="w-8 h-8 text-zinc-400 mx-auto" />
            <h1 className="text-lg font-bold text-white">Impossible de rejoindre la salle</h1>
            <p className="text-sm text-zinc-300">{wsError}</p>
            <p className="text-xs text-zinc-500">La partie a peut-être déjà commencé, ou l'invitation n'est plus valable : demande une nouvelle invitation.</p>
            <Btn kind="primary" className="w-full" onClick={() => goTo("home")}>
              Retour à l'accueil
            </Btn>
          </Card>
        </main>
      )}

      {boardScreen && (
        <main className="board-main flex-1 w-full max-w-[1720px] mx-auto p-3 lg:p-5 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-5">
          {screen === "multiplayer_match" && room && (
            // Large screens: the chat on the left of the board
            <RoomChat
              className="hidden xl:flex w-72 shrink-0 self-stretch max-h-[40rem]"
              lines={room.chat ?? []}
              canWrite={room.yourColor !== "spectator"}
              onSend={(text) => sendWs({ type: "chat", roomCode: room.roomCode, text })}
            />
          )}
          <div className="flex flex-col gap-2 items-center shrink-0 max-w-full lg:sticky lg:top-3 lg:self-start">
            <div className="board-col">{renderPlayer(opposite(orientation))}</div>
            {screen === "bot_match" && match && ((settings.showBotChat && settings.botChatTop !== false) || match.demo) && (
              // Always the same height: the board must not move when the bot speaks
              <div className="board-col" data-tour="bot-band">
                <div
                  aria-live="polite"
                  className={`h-11 rounded-xl px-3 flex items-center gap-2.5 text-sm border transition-colors ${
                    !botThinking && botBubble && /^(Attention|Échec|Fourchette|Ton|Ta|Je vise)/.test(botBubble)
                      ? "border-orange-500/50 bg-orange-500/10 text-orange-100"
                      : "border-white/10 bg-zinc-900/70 text-zinc-200"
                  }`}
                >
                  <Bot className="w-4 h-4 shrink-0 text-zinc-400" />
                  <span className="truncate">{botThinking ? "Je réfléchis..." : botBubble ? `« ${botBubble} »` : "À toi de jouer."}</span>
                </div>
              </div>
            )}
            <div className="board-row relative flex items-center gap-2.5">
              {((screen === "analysis" && (!drill || ((drill.status === "right" || drill.status === "revealed") && !stepping))) ||
                (screen === "bot_match" && settings.showEvalInMatch && !storyDark)) && (
                <EvalBar {...barEval} orientation={orientation} horizontal={phone} />
              )}
              {gameOver && <GameOver {...gameOver}>{match && afterGame?.game === match.id && <AfterGame state={afterGame} />}</GameOver>}
              <Board2D
                key={String(settings.coordinates)}
                fen={boardFen}
                turnColor={previewing && matched ? matched.mover : status.turn}
                movableColor={movableColor}
                orientation={orientation}
                dests={dests}
                lastMove={lastMove}
                badge={
                  inVariant && variantKind && node.uci
                    ? { square: node.uci.slice(2, 4), kind: variantKind }
                    : screen === "analysis" && drill
                    ? stepping
                      ? undefined
                      : drill.badge ?? undefined
                    : screen === "analysis" && matched && !previewing && lastMove
                    ? {
                        // Castling is written king onto rook (e1h1): the mark goes where the king lands
                        square: matched.san.startsWith("O-O")
                          ? `${matched.san.startsWith("O-O-O") ? "c" : "g"}${lastMove[1][1]}`
                          : lastMove[1],
                        kind: matched.classification,
                      }
                    : undefined
                }
                isCheck={status.isCheck && !previewing && !(storyDark && match?.story?.mode === "maitre")}
                theme={settings.boardTheme}
                coordinates={settings.coordinates}
                showDests={settings.showDests && !storyDark}
                highlightLastMove={settings.highlightLastMove && !storyDark}
                animationMs={settings.animationMs}
                autoQueen={settings.autoQueen}
                marksOwner={screen === "multiplayer_match" ? room?.gameId : tree}
                premoves={settings.premoves && (screen === "bot_match" || screen === "multiplayer_match")}
                autoShapes={poisonSquare ? [...shapes, { orig: poisonSquare, brush: "purple" }] : shapes}
                onMove={onBoardMove}
              />
              {storyDark && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 rounded-md"
                  style={{
                    background:
                      match?.story?.mode === "maitre"
                        ? "radial-gradient(circle at 50% 55%, rgba(232,160,64,.10) 0%, rgba(10,7,8,.35) 35%, rgba(10,7,8,.8) 80%)"
                        : "radial-gradient(circle at 50% 55%, rgba(232,160,64,.12) 0%, rgba(10,7,8,.32) 38%, rgba(10,7,8,.78) 85%)",
                  }}
                />
              )}
            </div>
            <div className="board-col">{renderPlayer(orientation)}</div>
            {screen === "analysis" && !drill && (
              <div className="board-col flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => update({ showEngineArrows: !settings.showEngineArrows })}
                  className={`px-2.5 py-1 rounded-lg border ${settings.showEngineArrows ? "border-emerald-500/50 text-emerald-300" : "border-white/10 text-zinc-500"}`}
                >
                  Flèche du moteur : {settings.showEngineArrows ? "oui" : "non"}
                </button>
                <button
                  type="button"
                  onClick={() => update({ moveArrows: !settings.moveArrows })}
                  className={`px-2.5 py-1 rounded-lg border ${settings.moveArrows ? "border-emerald-500/50 text-emerald-300" : "border-white/10 text-zinc-500"}`}
                >
                  Flèche du coup joué : {settings.moveArrows ? "oui" : "non"}
                </button>
              </div>
            )}
          </div>

          <aside className="w-full lg:w-[420px] space-y-3">
            <div className="flex items-center justify-between gap-1.5 text-sm">
              {phone && peek !== null ? (
                <button type="button" onClick={() => peekTo(null)} className="flex-1 min-w-0 truncate rounded-xl bg-sky-500/15 border border-sky-500/40 px-3 py-2 text-left font-semibold text-sky-100">
                  Revenir à la partie
                </button>
              ) : (
                <span className="flex-1 min-w-0 truncate text-zinc-400">
                  {opening ? opening.name : "Position de départ"}
                </span>
              )}
              {phone && !drill && (
                // Under the board, always in sight: no keyboard here, and the list of moves is folded
                <>
                  {inMatch ? (
                    <>
                      <StepButton icon={ChevronLeft} label="Coup précédent" disabled={(peek ?? livePly) === 0} onClick={() => peekTo((peek ?? livePly) - 1)} />
                      <StepButton icon={ChevronRight} label="Coup suivant" disabled={peek === null} onClick={() => peekTo((peek ?? livePly) + 1)} />
                    </>
                  ) : (
                    <>
                      <StepButton icon={ChevronsLeft} label="Début" onClick={() => nav("start")} />
                      <StepButton icon={ChevronLeft} label="Coup précédent" onClick={() => nav("back")} />
                      <StepButton icon={ChevronRight} label="Coup suivant" onClick={() => nav("forward")} />
                      <StepButton icon={ChevronsRight} label="Fin" onClick={() => nav("end")} />
                    </>
                  )}
                </>
              )}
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
                      <Btn onClick={() => startMatch(opposite(match.humanColor), { made: match.made ?? null, counts: match.counts !== false })}>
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
                    {match.story && (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm space-y-0.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-300">Histoire · {match.story.title}</p>
                        <p className="text-zinc-100">{match.story.objective}</p>
                        {match.story.badge && <p className="text-xs text-zinc-400">{match.story.badge}</p>}
                        {match.story.mode === "difficile" && match.hints && <p className="text-xs text-zinc-500">Difficile : un seul indice.</p>}
                      </div>
                    )}
                    <div className={match.hints && match.takeback ? "grid grid-cols-2 gap-2" : "grid gap-2"}>
                      {match.hints && <span data-tour="hint" className="contents"><Btn
                        disabled={status.turn !== match.humanColor || (match.story?.mode === "difficile" && storyHints.current >= 1 && hintStage === 0)}
                        onClick={() => void showHint(hintStage === 0 ? 1 : 2)}
                      >
                        <Lightbulb className="w-4 h-4 text-amber-400" />
                        {hintStage === 0 ? "Un indice" : "La solution"}
                      </Btn></span>}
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
                    <details className="group rounded-xl border border-white/10 px-3 py-1">
                      <summary className="cursor-pointer select-none py-1.5 text-sm font-semibold text-zinc-200 list-none flex items-center justify-between">
                        Options de la partie
                        <ChevronRight className="w-4 h-4 text-zinc-500 transition group-open:rotate-90" />
                      </summary>
                      <Toggle label="Barre d'évaluation" value={settings.showEvalInMatch} onChange={(v) => update({ showEvalInMatch: v })} />
                      <Toggle label="Barre calme (moins de grands sauts)" value={settings.calmBar !== false} onChange={(v) => update({ calmBar: v })} />
                      <Toggle label="Messages du bot en haut" value={settings.botChatTop !== false} onChange={(v) => update({ botChatTop: v })} />
                      <Toggle label="Sons" value={!settings.muted} onChange={(v) => update({ muted: !v })} />
                    </details>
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
                      <span className="text-sm text-zinc-400">{room.status === "waiting" ? "Code de la salle" : "Salle"}</span>
                      <strong className="font-mono text-emerald-400 select-all">{room.roomCode}</strong>
                    </div>
                    {room.status === "waiting" && (<>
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
                    {inviteNotice && <p className="text-sm text-emerald-300">{inviteNotice}</p>}
                    </>)}
                    {room.modeName && (
                      <p className="text-sm text-zinc-300">
                        Mode <strong className="text-white">{room.modeName}</strong>
                      </p>
                    )}
                    <p className="text-sm text-zinc-300">
                      {clockLabel(room.clocks.initialSeconds / 60, room.clocks.incrementSeconds)}
                      {room.startFen ? ", position personnalisée" : ""}
                    </p>
                    {room.status === "waiting" && (
                      <p className="text-xs text-zinc-500">Clique sur l'avatar d'un joueur pour voir son profil.</p>
                    )}
                    {room.status === "waiting" && account && (
                      <div className="rounded-xl border border-white/10 bg-zinc-950/60 p-3 space-y-2">
                        <p className="text-sm font-semibold text-white">Inviter un ami dans cette salle</p>
                        {invitable.length === 0 ? (
                          <p className="text-xs text-zinc-500">Ajoute des amis depuis le bouton Amis, en haut, pour les inviter ici.</p>
                        ) : (
                          <div className="space-y-1.5 max-h-48 overflow-y-auto">
                            {invitable.map((f) => (
                              <div key={f.id} className="flex items-center gap-2">
                                <Avatar avatar={f.avatar} color={f.color} photo={f.photo} size="w-7 h-7" />
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm text-zinc-100 truncate">{f.name}</span>
                                  <span className="block text-[11px] text-zinc-500">
                                    {f.status === "online" ? "en ligne" : f.status === "playing" ? "en partie" : "hors ligne"}
                                  </span>
                                </span>
                                <Btn
                                  className="!py-1 !px-2.5 !text-xs"
                                  disabled={invitedHere.includes(f.id)}
                                  onClick={() =>
                                    void sendInvite(serverUrl, f.id, room.roomCode).then(
                                      () => {
                                        setInvitedHere((l) => [...l, f.id]);
                                        setInviteNotice(`Invitation envoyée à ${f.name}.`);
                                      },
                                      (err) => setInviteNotice(err instanceof Error ? err.message : String(err)),
                                    )
                                  }
                                >
                                  {invitedHere.includes(f.id) ? "Invité" : "Inviter"}
                                </Btn>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    {moveList(room.status === "waiting" ? "En attente de ton ami..." : "Les Blancs commencent !")}
                    <RoomChat
                      className="xl:hidden"
                      lines={room.chat ?? []}
                      canWrite={room.yourColor !== "spectator"}
                      onSend={(text) => sendWs({ type: "chat", roomCode: room.roomCode, text })}
                    />
                    {room.status !== "waiting" && (
                      <div className="grid grid-cols-1 gap-1 pt-1 border-t border-white/10">
                        <Toggle label="Coups possibles" value={settings.showDests} onChange={(v) => update({ showDests: v })} />
                        <Toggle label="Coups en avance" value={settings.premoves} onChange={(v) => update({ premoves: v })} />
                        <Toggle label="Sons" value={!settings.muted} onChange={(v) => update({ muted: !v })} />
                      </div>
                    )}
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
                          ({endReason(room.reason, room.variant) ?? "fin"})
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

            {screen === "analysis" && drill && drillPuzzle && (
              <DrillPanel
                view={{ rows: drill.rows, puzzle: drillPuzzle, index: drill.index, total: drill.list.length, status: drill.status, hint: drill.hint, tries: drill.tries, message: drill.message, line: drill.line }}
                onHint={() => void hintDrill()}
                onReveal={() => void revealDrill()}
                onRetry={retryDrill}
                onGo={(i) => startDrill(drill.list, i)}
                step={drillStep}
                steps={lineFens.length - 1}
                onStep={setDrillStep}
                san={showSan}
                onExit={drillReturn.current ? exitDrill : undefined}
                exitLabel={drillReturn.current?.screen === "game_summary" ? "Retour au résumé de la partie" : undefined}
              />
            )}
            {screen === "analysis" && drill && (
              <Card className="!p-4 space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <MessageCircle className="w-4 h-4 text-amber-400" /> Demander au coach
                </h3>
                {coachPanel(["Pourquoi mon coup de la partie était mauvais ?", "Pourquoi le meilleur coup est meilleur ?", "Quel était le bon plan ici ?"])}
              </Card>
            )}
            {screen === "analysis" && !drill && (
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
                variant={inVariant ? { kind: variantKind } : null}
                onBackToGame={backToGame}
                drills={reviewDrills.map((d) => d.row)}
                drillSide={orientation}
                onDrill={drillFromReview}
                movesView={
                  <div className="space-y-3">
                    <div className="max-h-56 overflow-y-auto overscroll-contain rounded-xl bg-zinc-950 border border-zinc-800 p-2.5 leading-relaxed">
                      {renderVariations(analysisTree.current.root.id)}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Btn onClick={() => startMatch(status.turn, { fen })}>
                        <Swords className="w-4 h-4" /> Jouer d'ici
                      </Btn>
                      <Btn className="col-span-2" onClick={() => setAnalysisHome(true)}>
                        <FileUp className="w-4 h-4" /> Changer de partie
                      </Btn>
                      <Btn onClick={freshBoard}>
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
                  <div className="space-y-3">
                    <EnginePanel
                      fen={fen}
                      turn={status.turn}
                      lines={liveHere?.lines ?? null}
                      threatFen={threatFen}
                      threatLines={threat && threat.fen === threatFen ? threat.lines : null}
                      inCheck={status.isCheck}
                      onShapes={setEngineShapes}
                      onPlay={(ucis) => {
                        for (const u of ucis) {
                          if (!analysisTree.current.playUci(u)) break;
                        }
                        bumpTree();
                      }}
                    />
                    <ReferencePanel
                      serverUrl={serverUrl}
                      fen={fen}
                      onPlay={(u) => {
                        if (analysisTree.current.playUci(u)) bumpTree();
                      }}
                    />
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
      {!phone && friendsPanel}
      </div>
      {phone && !(screen === "bot_match" || screen === "multiplayer_match") && (
        <nav className="phone-nav shrink-0 grid grid-cols-4 border-t border-white/10 bg-zinc-950/95">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              data-nav={id}
              onClick={() => goTo(id, true)}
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


/** One move back or forward, under the board of a phone. */
function StepButton({ icon: Icon, label, onClick, disabled }: { icon: typeof Play; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="shrink-0 w-10 h-10 grid place-items-center rounded-xl bg-zinc-800 text-zinc-100 touch-manipulation disabled:opacity-35"
    >
      <Icon className="w-5 h-5" />
    </button>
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
      className={`flex flex-col items-center gap-1 rounded-2xl py-2.5 text-[11px] tracking-tight disabled:opacity-35 ${
        active ? "bg-amber-500 text-white font-bold" : "bg-zinc-800 text-zinc-200"
      }`}
    >
      <Icon className="w-5 h-5" /> {label}
    </button>
  );
}
