import { X } from "lucide-react";
import { isOlderVersion } from "@gambitlab/protocol";
import changelog from "../../../../CHANGELOG.md?raw";
import { APP_VERSION } from "../bridge/identity";
import { loadJson, saveJson } from "../bridge/storage";
import { Card } from "./ui";

export interface Release {
  version: string;
  date: string;
  sections: { title: string; items: string[] }[];
}

/** The CHANGELOG is bundled with the app: the history is readable offline. */
export const RELEASES: Release[] = (() => {
  const out: Release[] = [];
  for (const line of changelog.split("\n")) {
    const head = /^## \[([0-9.]+)\](?: - (\S+))?/.exec(line);
    if (head) out.push({ version: head[1]!, date: head[2] ?? "", sections: [] });
    else if (line.startsWith("### ")) out.at(-1)?.sections.push({ title: line.slice(4).trim(), items: [] });
    else if (line.trimStart().startsWith("- ")) out.at(-1)?.sections.at(-1)?.items.push(line.trimStart().slice(2).trim());
  }
  // Only the versions up to this one (the file may already list the next)
  return out.filter((r) => !isOlderVersion(APP_VERSION, r.version));
})();

/** Per channel, like every save: the test and normal versions are read separately. */
const SEEN_KEY = "gambitlab_seen_version_v1";
export const loadSeenVersion = (): string | null => loadJson<string>(SEEN_KEY);
export const markSeen = (): void => void saveJson(SEEN_KEY, APP_VERSION);
export const hasUnread = (seen: string | null): boolean => !seen || isOlderVersion(seen, APP_VERSION);

/** Versions installed since the last one read (all the skipped ones too). */
export const unreadReleases = (seen: string | null): Release[] =>
  seen ? RELEASES.filter((r) => isOlderVersion(seen, r.version)) : RELEASES.slice(0, 1);

const date = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("fr-FR", { dateStyle: "long" });
};

export function WhatsNew({ releases, title, onClose }: { releases: Release[]; title: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <Card className="max-w-lg w-full max-h-[85dvh] flex flex-col !p-0 !bg-zinc-900 !backdrop-blur-none">
        <div className="flex items-center justify-between px-5 pt-5 pb-3" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" title="Fermer" className="p-1.5 rounded-lg hover:bg-zinc-800" onClick={onClose}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-5 space-y-5" onClick={(e) => e.stopPropagation()}>
          {releases.map((r) => (
            <section key={r.version} className="space-y-2">
              <h3 className="font-bold text-amber-300">
                Version {r.version} <span className="text-xs font-normal text-zinc-500">{date(r.date)}</span>
              </h3>
              {r.sections.map((s) => (
                <div key={s.title}>
                  <p className="text-xs uppercase tracking-wide text-zinc-500">{s.title}</p>
                  <ul className="list-disc pl-5 text-sm text-zinc-200 space-y-0.5">
                    {s.items.map((i) => (
                      <li key={i}>{i.split("**").map((part, n) => (n % 2 ? <b key={n} className="text-white">{part}</b> : part.replace(/`/g, "")))}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      </Card>
    </div>
  );
}
