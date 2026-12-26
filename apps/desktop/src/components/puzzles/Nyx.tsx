import { NYX_ART } from "./nyxArt";

/** Nyx, the bat who hosts the puzzles (see the story bible). Lines are short and never mocking. */
const LINES = {
  start: { mood: "neutral", text: ["À toi de trouver.", "Regarde bien la position.", "Une énigme pour toi. Hi hi."] },
  good: { mood: "happy", text: ["Oui ! Continue.", "Bien. Et ensuite ?", "C'est ça, la suite maintenant."] },
  solved: { mood: "happy", text: ["Bien vu !", "Trop facile pour toi, hein ? Hi hi.", "Joli coup.", "Exactement."] },
  solvedHint: { mood: "happy", text: ["Trouvé, avec un petit coup de pouce.", "Voilà ! L'indice t'a mis sur la piste."] },
  solvedLate: { mood: "happy", text: ["Le deuxième essai compte aussi.", "Trouvé ! La prochaine fois, du premier coup."] },
  wrong: { mood: "worried", text: ["Pas tout à fait. Réessaie !", "Hmm, ce n'est pas ça. Regarde encore.", "Raté. L'adversaire a une réponse."] },
  hint: { mood: "surprised", text: ["Regarde cette pièce.", "Un indice : la pièce en vert."] },
  solution: { mood: "neutral", text: ["Voilà la suite. On la retient ?", "La solution. Rejoue-la dans ta tête."] },
} as const;

export type NyxKind = keyof typeof LINES;
export type NyxLine = { mood: keyof typeof NYX_ART; text: string };

export function nyxLine(kind: NyxKind): NyxLine {
  const l = LINES[kind];
  return { mood: l.mood, text: l.text[Math.floor(Math.random() * l.text.length)]! };
}

export function NyxPortrait({ mood, size = "w-12 h-12 lg:w-14 lg:h-14" }: { mood: keyof typeof NYX_ART; size?: string }) {
  // Static drawing shipped with the app (no user content)
  return <span className={`${size} shrink-0 block`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: NYX_ART[mood] }} />;
}

export function NyxSays({ line }: { line: NyxLine }) {
  return (
    <div className="flex items-start gap-3" aria-live="polite">
      <NyxPortrait mood={line.mood} />
      <p className="flex-1 rounded-2xl rounded-tl-sm bg-zinc-900 border border-white/10 px-3.5 py-1.5 lg:py-2.5 text-sm text-zinc-100">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-amber-400">Nyx</span>
        {line.text}
      </p>
    </div>
  );
}
