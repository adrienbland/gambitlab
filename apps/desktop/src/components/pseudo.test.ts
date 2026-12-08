import { describe, expect, it } from "vitest";
import { parseHandle, pseudoError } from "@gambitlab/protocol";

describe("pseudo rules", () => {
  it("accepts ordinary pseudos, the existing ones included", () => {
    for (const n of ["Adrien", "Joueur", "Garix", "jte v tham'hair", "Élodie_92", "Commodore", "technique"]) expect(pseudoError(n)).toBeNull();
  });
  it("refuses short, odd, reserved and rude ones", () => {
    for (const n of ["ab", "x..y", "-abc", "Ad-Min", "GambitLab fan", "Le modo", "CEO", "fdp", "c0nnard", "a".repeat(21)]) expect(pseudoError(n)).not.toBeNull();
  });
  it("reads pseudo#number", () => {
    expect(parseHandle("garix #4821")).toEqual({ name: "garix", tag: "4821" });
    expect(parseHandle("Adrien#ceo")).toEqual({ name: "Adrien", tag: "CEO" });
    expect(parseHandle("ABCD-EFGH")).toBeNull();
  });
});
