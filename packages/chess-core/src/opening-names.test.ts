import { describe, expect, it } from "vitest";
import { openingNameFr } from "./openings";
import { LICHESS_OPENINGS } from "./openings-lichess";

describe("opening names in French", () => {
  it.each([
    ["Sicilian Defense: Najdorf Variation", "Défense sicilienne : variante Najdorf"],
    ["King's Gambit Accepted: Bishop's Gambit, Bryan Countergambit", "Gambit du roi accepté : gambit du fou, contre-gambit Bryan"],
    ["Italian Game: Two Knights Defense, Modern Bishop's Opening", "Partie italienne : défense des deux cavaliers, ouverture Modern Bishop"],
    ["King's Indian Defense: Orthodox Variation, Classical System, Traditional Line", "Défense est-indienne : variante orthodoxe, système classique, ligne traditionnelle"],
    ["Caro-Kann Defense: Advance Variation", "Défense Caro-Kann : variante d'avance"],
  ])("%s", (en, fr) => expect(openingNameFr(en)).toBe(fr));

  it("leaves no word for a kind of opening in English", () => {
    const left = LICHESS_OPENINGS.map(([, name]) => openingNameFr(name)).filter((n) => /\b(Defense|Variation|Opening|Countergambit|Accepted|Declined)\b/.test(n));
    expect(left).toEqual([]);
  });
});
