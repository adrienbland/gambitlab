import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { findUpdate, installUpdate, type AvailableUpdate } from "../bridge/updates";
import { Btn, Card } from "./ui";

/** Shown on the home screen only, so it never interrupts a game. */
export function UpdateBanner() {
  const [update, setUpdate] = useState<AvailableUpdate | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void findUpdate().then((u) => {
      if (!cancelled) setUpdate(u);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!update) return null;
  const install = async () => {
    setBusy(true);
    setError(null);
    try {
      await installUpdate(setProgress);
    } catch (err) {
      setError(`Mise à jour impossible : ${err instanceof Error ? err.message : String(err)}`);
      setBusy(false);
    }
  };

  return (
    <Card className="!border-amber-500/40 flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0 flex-1">
        <p className="font-bold text-amber-300">
          {update.downgrade ? `Revenir à la version ${update.version}` : `Mise à jour ${update.version} disponible`}
        </p>
        {update.downgrade ? (
          <p className="text-sm text-zinc-300">
            C'est la version de ce canal, celle des autres joueurs. Tes parties et tes réglages sont conservés.
          </p>
        ) : update.body && (
          <p className="text-sm text-zinc-300 whitespace-pre-line max-h-40 overflow-y-auto">
            {update.body}
          </p>
        )}
        {error && <p className="text-sm text-red-300">{error}</p>}
      </div>
      <Btn kind="primary" disabled={busy} onClick={() => void install()}>
        <Download className="w-4 h-4" />
        {busy ? (progress === null ? "Téléchargement..." : `${progress} %`) : update.downgrade ? "Réinstaller et redémarrer" : "Installer et redémarrer"}
      </Btn>
    </Card>
  );
}
