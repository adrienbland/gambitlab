import { useMemo, useRef, useState } from "react";
import { Copy, KeyRound, QrCode, RefreshCw, ScanLine, Unlink } from "lucide-react";
import qrcode from "qrcode-generator";
import { copyTextUniversal } from "../bridge/clipboard";
import {
  createCode,
  deleteRemote,
  formatCode,
  linkSync,
  loadSync,
  parseCode,
  syncAvailable,
  unlinkSync,
} from "../bridge/sync";
import { Btn, Card, INPUT } from "./ui";

/** Reads a QR code from a photo (works in every browser, no live camera needed). */
async function readQr(file: File): Promise<string | null> {
  const { default: jsQR } = await import("jsqr");
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return jsQR(data, width, height)?.data ?? null;
}

export function SyncCard({ serverUrl, onSync }: { serverUrl: string; onSync: () => Promise<void> }) {
  const [state, setState] = useState(loadSync);
  const [draft, setDraft] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const photoRef = useRef<HTMLInputElement | null>(null);

  const qr = useMemo(() => {
    if (!state || !showCode) return null;
    const code = qrcode(0, "M");
    // The fragment after # is never sent to any server
    code.addData(`${serverUrl.replace(/\/$/, "")}/app/#sync=${state.code}`);
    code.make();
    return code.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
  }, [state, showCode, serverUrl]);

  const act = async (run: () => Promise<string>) => {
    setBusy(true);
    setMessage(null);
    try {
      setMessage(await run());
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Opération impossible.");
    } finally {
      setState(loadSync());
      setBusy(false);
    }
  };
  const link = (text: string) =>
    act(async () => {
      const code = parseCode(text);
      if (!code) throw new Error("Ce code n'est pas valide : il fait 32 lettres et chiffres.");
      linkSync(code);
      await onSync();
      setDraft("");
      return "Appareil relié.";
    });

  return (
    <Card>
      <h2 className="flex items-center gap-2 font-bold text-white mb-1">
        <KeyRound className="w-4 h-4 text-amber-400" /> Mes appareils
      </h2>
      {!syncAvailable() ? (
        <p className="text-sm text-zinc-400">
          La synchronisation demande une connexion sécurisée (https) ou l'app installée.
        </p>
      ) : state ? (
        <div className="space-y-3">
          <p className="text-sm text-zinc-400">
            Synchronisé et chiffré : le serveur ne peut pas lire tes parties.
            {state.syncedAt ? ` Dernière synchro : ${new Date(state.syncedAt).toLocaleString("fr-FR")}.` : ""}
          </p>
          <div className="flex flex-wrap gap-2">
            <Btn kind="primary" disabled={busy} onClick={() => void act(async () => (await onSync(), "Tout est à jour."))}>
              <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} /> Synchroniser
            </Btn>
            <Btn onClick={() => setShowCode((v) => !v)}>
              <QrCode className="w-4 h-4" /> {showCode ? "Cacher le code" : "Relier un appareil"}
            </Btn>
          </div>
          {showCode && qr && (
            <div className="space-y-3">
              <div
                className="w-52 max-w-full rounded-xl overflow-hidden bg-white p-1"
                // Built locally by qrcode-generator from our own text
                dangerouslySetInnerHTML={{ __html: qr }}
              />
              <p className="text-sm text-zinc-400">
                Scanne-le avec l'autre appareil, ou copie le code. C'est aussi ta{" "}
                <strong className="text-amber-300">clé de secours</strong> : garde-la dans ton gestionnaire de mots
                de passe. Sans elle et sans appareil relié, tes données sont perdues. Ne la donne à personne.
              </p>
              <code className="block text-sm break-all select-all bg-zinc-950 rounded-xl p-3">
                {formatCode(state.code)}
              </code>
              <Btn
                onClick={() =>
                  void copyTextUniversal(formatCode(state.code)).then((ok) =>
                    setMessage(ok ? "Clé copiée." : "Copie bloquée : sélectionne la clé à la main."),
                  )
                }
              >
                <Copy className="w-4 h-4" /> Copier la clé
              </Btn>
            </div>
          )}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            <Btn
              kind="ghost"
              disabled={busy}
              onClick={() => {
                if (!window.confirm("Délier cet appareil ? Tes parties restent ici. Note ta clé avant, si c'est ton dernier appareil.")) return;
                unlinkSync();
                setShowCode(false);
                setState(null);
              }}
            >
              <Unlink className="w-4 h-4" /> Délier cet appareil
            </Btn>
            <Btn
              kind="ghost"
              disabled={busy}
              onClick={() => {
                if (!window.confirm("Effacer la copie chiffrée du serveur et délier cet appareil ? Un autre appareil encore relié la recréera.")) return;
                void act(async () => {
                  await deleteRemote(serverUrl);
                  unlinkSync();
                  setShowCode(false);
                  return "Copie effacée du serveur.";
                });
              }}
            >
              Effacer la copie du serveur
            </Btn>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-zinc-400">
            Retrouve tes parties, ton profil et tes réglages sur tous tes appareils, sans e-mail ni mot de passe.
            Facultatif.
          </p>
          <Btn
            kind="primary"
            className="w-full"
            disabled={busy}
            onClick={() =>
              void act(async () => {
                linkSync(createCode());
                try {
                  await onSync();
                } catch (err) {
                  unlinkSync();
                  throw err;
                }
                setShowCode(true);
                return "Synchronisation activée. Garde la clé de secours ci-dessus.";
              })
            }
          >
            Activer sur cet appareil
          </Btn>
          <p className="text-sm text-zinc-400">Déjà activée ailleurs ?</p>
          <div className="flex gap-2">
            <input
              className={`${INPUT} font-mono`}
              placeholder="Coller la clé"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void link(draft);
              }}
            />
            <Btn disabled={busy} onClick={() => void link(draft)}>
              Relier
            </Btn>
          </div>
          <Btn className="w-full" disabled={busy} onClick={() => photoRef.current?.click()}>
            <ScanLine className="w-4 h-4" /> Photographier le QR code
          </Btn>
          <input
            ref={photoRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              void readQr(file).then(
                (text) => (text ? link(text) : setMessage("QR code illisible, réessaie plus près.")),
                () => setMessage("Photo illisible."),
              );
            }}
          />
        </div>
      )}
      {message && <p className="text-sm text-amber-300 mt-3">{message}</p>}
    </Card>
  );
}
