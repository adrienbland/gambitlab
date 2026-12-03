import { isDesktop } from "../bridge/native";
import { UpdateBanner } from "./UpdateBanner";
import { Btn, Card } from "./ui";

/** The server runs a newer version: games, coach and sync stay closed until the app is updated. */
export function UpdateRequired({ serverVersion, serverUrl }: { serverVersion: string; serverUrl: string }) {
  return (
    <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="max-w-lg w-full space-y-4">
        <h2 className="text-xl font-bold">Mise à jour obligatoire</h2>
        <p className="text-sm text-zinc-300">
          Le serveur est passé à la version {serverVersion}. Installe-la pour continuer à jouer en ligne, contre
          les bots, et pour utiliser le coach et la synchro. Tes parties et tes réglages sont conservés.
        </p>
        {isDesktop ? (
          <>
            <UpdateBanner serverUrl={serverUrl} />
            <p className="text-xs text-zinc-500">
              Rien ne s'affiche ? Télécharge l'installeur sur{" "}
              <a className="underline" href={`${serverUrl.replace(/\/$/, "")}/#telecharger`} target="_blank" rel="noreferrer">
                le site
              </a>
              .
            </p>
          </>
        ) : (
          <Btn kind="primary" onClick={() => window.location.reload()}>
            Recharger la page
          </Btn>
        )}
      </Card>
    </div>
  );
}
