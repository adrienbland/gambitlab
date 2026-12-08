import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import type { LucideIcon } from "lucide-react";

/**
 * The app's own context menu: right click on a computer, long press on a phone. One host is
 * mounted in App; any element opens it with `menuProps(() => items)`.
 */
export interface MenuItem {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  danger?: boolean;
  hidden?: boolean;
}

type Open = { x: number; y: number; items: MenuItem[] } | null;
let setOpenGlobal: ((o: Open) => void) | null = null;

function openAt(x: number, y: number, items: MenuItem[]) {
  const shown = items.filter((i) => !i.hidden);
  if (shown.length) setOpenGlobal?.({ x, y, items: shown });
}

/** Props that open the menu on right click and on a long press (500 ms) */
export function menuProps(items: () => MenuItem[]) {
  let timer: number | null = null;
  let start: [number, number] | null = null;
  const cancel = () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
  };
  return {
    onContextMenu: (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      openAt(e.clientX, e.clientY, items());
    },
    onTouchStart: (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      start = [t.clientX, t.clientY];
      cancel();
      timer = window.setTimeout(() => {
        timer = null;
        if (start) openAt(start[0], start[1], items());
      }, 500);
    },
    onTouchMove: (e: TouchEvent) => {
      const t = e.touches[0];
      if (t && start && Math.hypot(t.clientX - start[0], t.clientY - start[1]) > 10) cancel();
    },
    onTouchEnd: cancel,
  };
}

export function ContextMenuHost(): ReactNode {
  const [open, setOpen] = useState<Open>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  useEffect(() => {
    setOpenGlobal = setOpen;
    return () => {
      setOpenGlobal = null;
    };
  }, []);
  // Keep the menu inside the window
  useEffect(() => {
    if (!open) return setPos(null);
    const r = ref.current?.getBoundingClientRect();
    const w = r?.width ?? 220;
    const h = r?.height ?? 200;
    setPos({ left: Math.max(8, Math.min(open.x, window.innerWidth - w - 8)), top: Math.max(8, Math.min(open.y, window.innerHeight - h - 8)) });
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(null);
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("pointerdown", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", key);
    };
  }, [open]);
  if (!open) return null;
  return (
    <div
      ref={ref}
      role="menu"
      onPointerDown={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
      style={{ left: pos?.left ?? open.x, top: pos?.top ?? open.y, visibility: pos ? "visible" : "hidden" }}
      className="fixed z-[100] min-w-[13rem] max-w-[18rem] rounded-xl border border-white/10 bg-zinc-900/95 backdrop-blur p-1 shadow-2xl"
    >
      {open.items.map((it) => {
        const Icon = it.icon;
        return (
          <button
            key={it.label}
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(null);
              it.onClick();
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm transition ${
              it.danger ? "text-red-300 hover:bg-red-500/15" : "text-zinc-100 hover:bg-white/[0.07]"
            }`}
          >
            {Icon && <Icon className={`w-4 h-4 shrink-0 ${it.danger ? "text-red-400" : "text-amber-400"}`} />}
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
