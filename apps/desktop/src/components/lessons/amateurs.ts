/**
 * What players rated 900 to 1900 play in the opening (Lichess games of a month, CC0), so that a
 * training game meets the moves people really play, not only those of the books.
 * The table is written by scripts/amateur-tree.mjs and only loaded when such a game starts.
 */
type Table = Record<string, string>;
let table: Promise<Table> | null = null;
const load = () => (table ??= import("./amateurs.json").then((m) => m.default as Table));

/** Position without its clocks, in 32 bits (FNV-1a). Same as in the script. */
export function positionHash(fen: string): string {
  const k = fen.split(" ").slice(0, 4).join(" ");
  let h = 0x811c9dc5;
  for (let i = 0; i < k.length; i++) h = Math.imul(h ^ k.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

export interface AmateurMove {
  uci: string;
  /** Share of the games, in hundredths */
  share: number;
}
export function parseMoves(line: string | undefined): AmateurMove[] {
  const w = line?.split(" ") ?? [];
  const out: AmateurMove[] = [];
  for (let i = 0; i + 1 < w.length; i += 2) out.push({ uci: w[i]!, share: Number(w[i + 1]) });
  return out;
}

/** The moves played there, the most frequent first; empty once out of the common openings. */
export const amateurMoves = async (fen: string): Promise<AmateurMove[]> => parseMoves((await load())[positionHash(fen)]);

/** One of them, drawn with its real frequency. `legal`: the moves the position allows. */
export function drawMove(moves: AmateurMove[], legal: (uci: string) => boolean, random = Math.random): AmateurMove | null {
  const ok = moves.filter((m) => m.share > 0 && legal(m.uci));
  let x = random() * ok.reduce((a, m) => a + m.share, 0);
  for (const m of ok) if ((x -= m.share) < 0) return m;
  return ok[0] ?? null;
}
