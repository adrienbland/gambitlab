import { useEffect, useRef } from "react";
import { CircleHelp, Compass, ExternalLink, Settings, User, UserRound, Volume2, VolumeX } from "lucide-react";

/**
 * The menu behind the player's avatar (top right): their page, profile and account, settings,
 * help, sound. Closes on a click outside, on Escape, or once an item is chosen.
 */
export function AvatarMenu({
  name,
  signedIn,
  muted,
  webVersion,
  onClose,
  onMyPage,
  onProfile,
  onSettings,
  onHelp,
  onTour,
  onToggleSound,
}: {
  name: string;
  signedIn: boolean;
  muted: boolean;
  webVersion: boolean;
  onClose: () => void;
  onMyPage: () => void;
  onProfile: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onTour: () => void;
  onToggleSound: () => void;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (box.current?.contains(t) || t.closest('[data-tour="avatar"]')) return;
      onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  // Focus the first item, for the keyboard
  useEffect(() => {
    box.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, []);

  const pick = (fn: () => void) => () => {
    onClose();
    fn();
  };
  const item = "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-zinc-200 hover:bg-zinc-800 hover:text-white focus:bg-zinc-800 focus:outline-none text-left";
  return (
    <div
      ref={box}
      role="menu"
      aria-label="Mon menu"
      className="fixed z-[65] right-3 top-[calc(3.5rem+env(safe-area-inset-top))] w-72 max-w-[calc(100vw-24px)] rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl p-2 animate-[fadeIn_120ms_ease-out]"
    >
      <p className="px-3 pt-1.5 pb-2 text-xs text-zinc-500 truncate">
        {name} · {signedIn ? "connecté" : "pas connecté"}
      </p>
      <button type="button" role="menuitem" className={item} onClick={pick(onMyPage)}>
        <UserRound className="w-4 h-4 text-amber-400" /> Ma page
      </button>
      <button type="button" role="menuitem" className={item} onClick={pick(onProfile)}>
        <User className="w-4 h-4 text-amber-400" /> Mon profil et mon compte
      </button>
      <button type="button" role="menuitem" className={item} onClick={pick(onSettings)}>
        <Settings className="w-4 h-4 text-amber-400" /> Paramètres
      </button>
      <div className="my-1.5 h-px bg-white/10" />
      <button type="button" role="menuitem" className={item} onClick={pick(onHelp)}>
        <CircleHelp className="w-4 h-4 text-amber-400" /> Aide : guides illustrés
      </button>
      <button type="button" role="menuitem" className={item} onClick={pick(onTour)}>
        <Compass className="w-4 h-4 text-amber-400" /> Relancer la visite guidée
      </button>
      <button type="button" role="menuitemcheckbox" aria-checked={!muted} className={item} onClick={onToggleSound}>
        {muted ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
        Son : {muted ? "coupé" : "activé"}
      </button>
      {webVersion && (
        <>
          <div className="my-1.5 h-px bg-white/10" />
          <button type="button" role="menuitem" className={item} onClick={pick(() => window.location.assign("/"))}>
            <ExternalLink className="w-4 h-4 text-amber-400" /> Retour au site
          </button>
        </>
      )}
    </div>
  );
}
