import type { ReactNode } from "react";

/** What the faces are drawn with: shared colours, shapes, and what a head must say about itself */
export const INK = "#0E0E10";
export const IVORY = "#F2EDE3";
export const SKIN = "#E8C4A8";
export const STEEL = "#AEB4BD";
export const DARK_STEEL = "#6E757F";
export const GOLD = "#E5B93C";

export interface Head {
  label: string;
  group: "Le royaume" | "Les bêtes" | "Les créatures" | "La gourmandise" | "Le ciel" | "Les machines" | "Les pièces";
  /** Where a hat sits, and how wide it is */
  top: number;
  wide?: number;
  eyes: { y: number; dx?: number; iris?: string; r?: number; brow?: string };
  mouth?: { y: number; w?: number; color?: string } | null;
  art: (accent: string) => ReactNode;
  /** Drawn over the face */
  front?: (accent: string) => ReactNode;
}

export const Bust = ({ fill, collar }: { fill: string; collar?: string }) => (
  <>
    <path d="M26 206 Q32 154 100 148 Q168 154 174 206 Z" fill={fill} />
    {collar && <path d="M74 152 L100 178 L126 152 Q100 160 74 152 Z" fill={collar} />}
  </>
);
export const Face = ({ fill = SKIN, r = 44, y = 98 }: { fill?: string; r?: number; y?: number }) => <circle cx="100" cy={y} r={r} fill={fill} />;
export const Two = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <g transform="translate(200 0) scale(-1 1)">{children}</g>
  </>
);

export interface Extra {
  label: string;
  /** A hat is drawn around (0, 0), the top of the skull; an accessory gets the head */
  art: (accent: string) => ReactNode;
}
export type Item = { label: string; art: (h: Head, accent: string) => ReactNode };
