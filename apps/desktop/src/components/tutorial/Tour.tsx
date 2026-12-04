import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Compass, X } from "lucide-react";
import { loadJson, saveJson } from "../../bridge/storage";
import { Btn } from "../ui";

export interface TourStep {
  title: string;
  text: string;
  /** CSS selector of what the bubble points at; the first visible match. None: centred bubble */
  target?: string;
  /** Run when the step opens (change screen, prepare the board...) */
  before?: () => void;
  /** The step waits for the player to do something; it moves on by itself once true */
  waitFor?: () => boolean;
  /** Shown while waiting */
  waitText?: string;
  /** With waitFor: the step stays until "Suivant" (enabled once done) instead of moving on by itself */
  manual?: boolean;
  /** An extra button in the bubble (e.g. "Créer mon compte"); it ends the tour */
  action?: { label: string; run: () => void };
}

const TOUR_KEY = "gambitlab_tour_v1";
type TourMemory = { done?: boolean; laterAt?: number };
/** Offered once to everyone; "Plus tard" asks again the next day. */
export function shouldOfferTour(): boolean {
  const m = loadJson<TourMemory>(TOUR_KEY);
  if (m?.done) return false;
  return !m?.laterAt || Date.now() - m.laterAt > 86_400_000;
}
export const tourDecided = () => !shouldOfferTour();
export const rememberTour = (m: TourMemory) => saveJson(TOUR_KEY, m);

function findTarget(selector?: string): HTMLElement | null {
  if (!selector) return null;
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return el;
  }
  return null;
}

/**
 * The one window on arrival. Signed out: welcome, with the tour and the account side by side.
 * Signed in: only the tour.
 */
export function TourOffer({
  onStart,
  onLater,
  onNever,
  onAccount,
}: {
  onStart: () => void;
  onLater: () => void;
  onNever: () => void;
  /** Signed out only: sign in first, the tour is offered once back */
  onAccount?: () => void;
}) {
  if (onAccount) {
    return (
      <div className="fixed inset-0 z-[70] bg-black/60 grid place-items-center p-4" role="dialog" aria-label="Bienvenue">
        <div className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-amber-500/40 shadow-2xl p-5 space-y-3">
          <Compass className="w-8 h-8 text-amber-400" />
          <h2 className="text-xl font-bold text-white">Bienvenue sur GambitLab</h2>
          <p className="text-sm text-zinc-300">
            Découvre l'app en deux minutes avec la visite guidée, ou crée ton compte gratuit (sans mot de passe) : il sert au coach IA, à l'entraînement, à créer une salle et à avoir des amis.
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <Btn kind="primary" onClick={onStart}>
              Faire la visite (2 min)
            </Btn>
            <Btn onClick={onAccount}>Créer mon compte</Btn>
            <Btn kind="ghost" onClick={onLater}>
              Plus tard
            </Btn>
          </div>
          <p className="text-[11px] text-zinc-500">La visite se relance à tout moment depuis ton menu (ton avatar en haut à droite).</p>
        </div>
      </div>
    );
  }
  return (
    <div className="fixed inset-0 z-[70] bg-black/60 grid place-items-center p-4" role="dialog" aria-label="Visite guidée">
      <div className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-amber-500/40 shadow-2xl p-5 space-y-3">
        <Compass className="w-8 h-8 text-amber-400" />
        <h2 className="text-xl font-bold text-white">Faire le tour de GambitLab ?</h2>
        <p className="text-sm text-zinc-300">
          Deux minutes pour découvrir l'app pas à pas : jouer, analyser une partie, tes amis, ton profil. Tu peux arrêter quand tu veux et relancer la visite depuis ton menu (ton avatar).
        </p>
        <div className="flex flex-col gap-2 pt-1">
          <Btn kind="primary" onClick={onStart}>
            C'est parti
          </Btn>
          <div className="grid grid-cols-2 gap-2">
            <Btn onClick={onLater}>Plus tard</Btn>
            <Btn kind="ghost" onClick={onNever}>
              Non merci
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Step-by-step tour over the real app: a bright frame around the element of the step and a
 * bubble that explains it. The app stays usable underneath; some steps wait for the player to
 * act (play a move) and move on by themselves.
 */
export function Tour({ steps, onClose }: { steps: TourStep[]; onClose: (finished: boolean) => void }) {
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [bubble, setBubble] = useState<{ left: number; top: number } | null>(null);
  /** Frame and bubble appear only once the element has stopped moving: no jump across the screen */
  const [ready, setReady] = useState(false);
  /** For manual steps: the expected action is done */
  const [met, setMet] = useState(false);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const step = steps[i]!;
  const last = i === steps.length - 1;

  // Open the step, then follow its element (screens change, panels open, the page scrolls)
  useEffect(() => {
    // The bubble keeps its place until measured again (hidden meanwhile): resetting it here ran after
    // the layout pass, so a step without a target never got a position and stayed invisible
    setRect(null);
    setReady(false);
    setMet(false);
    step.before?.();
    const opened = Date.now();
    let scrolled = false;
    let last: DOMRect | null = null;
    const track = () => {
      const el = findTarget(step.target);
      if (el && !scrolled) {
        scrolled = true;
        el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      const r = el ? el.getBoundingClientRect() : null;
      setRect(r);
      // Shown once still (two equal readings), at once without a target, or after a while if it never shows up
      const still = r && last && Math.abs(r.top - last.top) < 1 && Math.abs(r.left - last.left) < 1;
      if (!step.target || still || Date.now() - opened > 1500) setReady(true);
      last = r;
      const done = Boolean(step.waitFor?.());
      if (step.manual) setMet(done);
      else if (done) setI((n) => (n === i ? Math.min(n + 1, steps.length - 1) : n));
    };
    const t0 = window.setTimeout(track, 60);
    const id = window.setInterval(track, 150);
    return () => {
      window.clearTimeout(t0);
      window.clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Bubble next to the element: below if it fits, else above, else at the bottom of the screen
  useLayoutEffect(() => {
    const b = bubbleRef.current;
    if (!b) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = b.offsetWidth;
    const h = b.offsetHeight;
    if (!rect) {
      setBubble({ left: (vw - w) / 2, top: (vh - h) / 2 });
      return;
    }
    const left = Math.min(Math.max(12, rect.left + rect.width / 2 - w / 2), vw - w - 12);
    const below = rect.bottom + 14;
    const above = rect.top - h - 14;
    if (below + h < vh - 8) return setBubble({ left, top: below });
    if (above > 8) return setBubble({ left, top: above });
    // Tall element (the board): beside it, never on top of it
    const sideTop = Math.min(Math.max(12, rect.top + rect.height / 2 - h / 2), vh - h - 12);
    if (rect.right + 14 + w < vw - 8) return setBubble({ left: rect.right + 14, top: sideTop });
    if (rect.left - 14 - w > 8) return setBubble({ left: rect.left - 14 - w, top: sideTop });
    setBubble({ left, top: vh - h - 12 });
  }, [rect, i]);

  const pad = 6;
  return (
    <div className="fixed inset-0 z-[75] pointer-events-none" aria-live="polite">
      {rect && ready ? (
        <div
          key={i}
          className="absolute rounded-2xl border-2 border-amber-400 animate-[fadeIn_200ms_ease-out]"
          style={{
            left: rect.left - pad,
            top: rect.top - pad,
            width: rect.width + pad * 2,
            height: rect.height + pad * 2,
            boxShadow: "0 0 0 9999px rgba(0,0,0,0.6)",
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-black/60" />
      )}
      <div
        ref={bubbleRef}
        role="dialog"
        aria-label={step.title}
        className={`absolute pointer-events-auto w-[min(22rem,calc(100vw-24px))] rounded-2xl bg-zinc-900 border border-amber-500/50 shadow-2xl p-4 space-y-2.5 transition-opacity duration-200 ${
          ready && bubble ? "opacity-100" : "opacity-0"
        }`}
        style={bubble ? { left: bubble.left, top: bubble.top } : { left: 12, top: 12 }}
      >
        <div className="flex items-start gap-2">
          <p className="text-[11px] uppercase tracking-wide text-amber-400 font-semibold flex-1">
            Visite guidée · {i + 1} / {steps.length}
          </p>
          <button type="button" title="Arrêter la visite" onClick={() => onClose(false)} className="p-1 -m-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800">
            <X className="w-4 h-4" />
          </button>
        </div>
        <h3 className="text-base font-bold text-white">{step.title}</h3>
        <p className="text-sm text-zinc-300 leading-relaxed">{step.text}</p>
        {step.waitFor && !met && <p className="text-xs text-sky-300 animate-pulse">{step.waitText ?? "À toi de jouer..."}</p>}
        <div className="h-1 rounded-full bg-zinc-800 overflow-hidden">
          <div className="h-full bg-amber-500 transition-all" style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
        </div>
        {step.action && (
          <Btn kind="primary" className="w-full !py-2" onClick={step.action.run}>
            {step.action.label}
          </Btn>
        )}
        <div className="flex items-center gap-2 pt-0.5">
          {i > 0 && (
            <Btn kind="ghost" className="!py-1.5 !px-2.5 !text-xs" onClick={() => setI(i - 1)}>
              <ChevronLeft className="w-3.5 h-3.5" /> Précédent
            </Btn>
          )}
          <Btn kind="primary" className="!py-1.5 !px-3 !text-xs ml-auto" onClick={() => (last ? onClose(true) : setI(i + 1))}>
            {last ? "Terminer" : step.waitFor && !met ? "Passer cette étape" : "Suivant"} {!last && <ChevronRight className="w-3.5 h-3.5" />}
          </Btn>
        </div>
      </div>
    </div>
  );
}
