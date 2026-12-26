import type { ReactNode } from "react";
import type { BotLook } from "@gambitlab/protocol";
import type { Mood } from "../story/chapter1";
import { Eyes, Medallion, Mouth } from "../story/portraits";

/**
 * The faces of the bots made by players: a head, a colour, a hat and an accessory, all drawn here
 * in the flat medallion style of the story. A head says where its eyes, its mouth and the top of
 * its skull are, so that every hat and every pair of glasses fits every head.
 */

export const BOT_COLORS = {
  crimson: { label: "Rouge sang", bg: "#2B0F16", glow: "#8A2A3E", accent: "#E0475B" },
  ember: { label: "Braise", bg: "#2A160C", glow: "#8A4A22", accent: "#EE8A3A" },
  gold: { label: "Or", bg: "#29200E", glow: "#8A6E26", accent: "#E5B93C" },
  moss: { label: "Mousse", bg: "#141F12", glow: "#4A7A3A", accent: "#8CC06A" },
  jade: { label: "Jade", bg: "#0E211B", glow: "#2F7A62", accent: "#4DBD94" },
  ice: { label: "Glace", bg: "#0E1D28", glow: "#2F6A90", accent: "#5FB3E8" },
  night: { label: "Nuit", bg: "#12162B", glow: "#3F4E9A", accent: "#8695F2" },
  violet: { label: "Violette", bg: "#1E1230", glow: "#6A3F9A", accent: "#B484F2" },
  rose: { label: "Rose", bg: "#2A1222", glow: "#9A3F72", accent: "#F07CB0" },
  ivory: { label: "Ivoire", bg: "#2A2722", glow: "#8A8272", accent: "#E3D9C4" },
} as const;
export type BotColor = keyof typeof BOT_COLORS;
export const colorOf = (id: string) => BOT_COLORS[id as BotColor] ?? BOT_COLORS.crimson;

const INK = "#0E0E10";
const IVORY = "#F2EDE3";
const SKIN = "#E8C4A8";
const STEEL = "#AEB4BD";
const DARK_STEEL = "#6E757F";
const GOLD = "#E5B93C";

interface Head {
  label: string;
  group: "Le royaume" | "Les bêtes" | "Les créatures" | "Les machines" | "Les pièces";
  /** Where a hat sits, and how wide it is */
  top: number;
  wide?: number;
  eyes: { y: number; dx?: number; iris?: string; r?: number; brow?: string };
  mouth?: { y: number; w?: number; color?: string } | null;
  art: (accent: string) => ReactNode;
  /** Drawn over the face */
  front?: (accent: string) => ReactNode;
}

const Bust = ({ fill, collar }: { fill: string; collar?: string }) => (
  <>
    <path d="M26 206 Q32 154 100 148 Q168 154 174 206 Z" fill={fill} />
    {collar && <path d="M74 152 L100 178 L126 152 Q100 160 74 152 Z" fill={collar} />}
  </>
);
const Face = ({ fill = SKIN, r = 44, y = 98 }: { fill?: string; r?: number; y?: number }) => <circle cx="100" cy={y} r={r} fill={fill} />;
const Two = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <g transform="translate(200 0) scale(-1 1)">{children}</g>
  </>
);

export const HEADS: Record<string, Head> = {
  /* ------------------------------------------------------------------ The kingdom */
  knight: {
    label: "Chevalier", group: "Le royaume", top: 50, eyes: { y: 94, dx: 17, iris: "#FFD9A0", r: 4.6 }, mouth: null,
    art: (a) => (
      <>
        <Bust fill={DARK_STEEL} />
        <path d="M54 96 Q54 46 100 46 Q146 46 146 96 L140 142 Q100 162 60 142 Z" fill={STEEL} />
        <path d="M58 82 H142 V104 Q100 112 58 104 Z" fill={INK} />
        <path d="M100 46 V160" stroke={DARK_STEEL} strokeWidth="4" />
        <path d="M84 122 v18 M74 120 v14 M116 122 v18 M126 120 v14" stroke={DARK_STEEL} strokeWidth="4" strokeLinecap="round" />
        <path d="M100 48 Q92 18 122 10 Q150 8 158 34 Q136 26 124 34 Q110 40 104 50 Z" fill={a} />
      </>
    ),
  },
  king: {
    label: "Roi", group: "Le royaume", top: 40, eyes: { y: 94 }, mouth: { y: 126, w: 9, color: "#7A2A2A" },
    art: (a) => (
      <>
        <Bust fill={a} collar={IVORY} />
        <path d="M34 184 Q100 150 166 184" stroke={IVORY} strokeWidth="12" fill="none" strokeDasharray="10 7" />
        <Face />
        <path d="M56 104 Q58 156 100 160 Q142 156 144 104 Q130 112 100 112 Q70 112 56 104 Z" fill="#8A5A34" />
        <path d="M58 66 L52 34 L74 50 L100 26 L126 50 L148 34 L142 66 Q100 54 58 66 Z" fill={GOLD} stroke="#A87E1E" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="100" cy="48" r="5" fill={a} />
      </>
    ),
  },
  queen: {
    label: "Reine", group: "Le royaume", top: 42, eyes: { y: 98 }, mouth: { y: 122, w: 8, color: "#B5203A" },
    art: (a) => (
      <>
        <path d="M46 100 Q40 180 62 196 H138 Q160 180 154 100 Q148 44 100 44 Q52 44 46 100 Z" fill="#2A1A18" />
        <Bust fill={a} collar={IVORY} />
        <Face r={41} />
        <path d="M58 92 Q62 58 100 58 Q138 58 142 92 Q122 70 100 78 Q78 70 58 92 Z" fill="#2A1A18" />
        <path d="M64 58 L62 36 L80 48 L100 28 L120 48 L138 36 L136 58 Q100 46 64 58 Z" fill={GOLD} stroke="#A87E1E" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="70" cy="112" r="6" fill="#F06F6F" opacity=".35" />
        <circle cx="130" cy="112" r="6" fill="#F06F6F" opacity=".35" />
        <circle cx="58" cy="118" r="4" fill={GOLD} />
        <circle cx="142" cy="118" r="4" fill={GOLD} />
      </>
    ),
  },
  jester: {
    label: "Bouffon", group: "Le royaume", top: 52, eyes: { y: 98 }, mouth: { y: 120, w: 14, color: "#8A1F2E" },
    art: (a) => (
      <>
        <Bust fill={IVORY} />
        <path d="M30 200 L52 160 L72 186 L100 156 L128 186 L148 160 L170 200 Z" fill={a} />
        <Face fill="#F5EDE4" />
        <path d="M56 90 Q54 48 100 48 Q80 60 78 84 Z" fill={a} />
        <path d="M144 90 Q146 48 100 48 Q120 60 122 84 Z" fill="#3A3A40" />
        <path d="M56 90 Q20 70 24 36 Q48 34 100 50 Q70 60 56 90 Z" fill={a} />
        <path d="M144 90 Q180 70 176 36 Q152 34 100 50 Q130 60 144 90 Z" fill="#3A3A40" />
        <circle cx="25" cy="34" r="8" fill={GOLD} />
        <circle cx="175" cy="34" r="8" fill={GOLD} />
        <circle cx="72" cy="114" r="8" fill={a} opacity=".55" />
        <circle cx="128" cy="114" r="8" fill={a} opacity=".55" />
      </>
    ),
  },
  pirate: {
    label: "Pirate", group: "Le royaume", top: 56, eyes: { y: 98 }, mouth: { y: 124, w: 11 },
    art: (a) => (
      <>
        <Bust fill="#2A2A30" collar={IVORY} />
        <Face fill="#D9A47E" />
        <path d="M62 118 Q66 146 100 148 Q134 146 138 118 Q120 136 100 134 Q80 136 62 118 Z" fill="#3A2418" />
        <path d="M54 88 Q54 50 100 50 Q146 50 146 88 Q100 70 54 88 Z" fill={a} />
        <path d="M146 80 l22 -6 l-6 14 l12 10 l-28 -4 Z" fill={a} />
        <g fill={IVORY} opacity=".85"><circle cx="76" cy="66" r="4" /><circle cx="100" cy="60" r="4" /><circle cx="124" cy="66" r="4" /></g>
      </>
    ),
    front: () => (
      <>
        <path d="M58 82 L142 104" stroke={INK} strokeWidth="4" />
        <path d="M102 88 Q118 84 132 96 Q130 114 116 112 Q102 108 102 88 Z" fill={INK} />
      </>
    ),
  },
  witch: {
    label: "Sorcière", group: "Le royaume", top: 58, wide: 1.1, eyes: { y: 100, iris: "#3A1A4A" }, mouth: { y: 126, w: 10, color: "#4A1A3A" },
    art: (a) => (
      <>
        <path d="M44 96 Q34 170 58 198 H142 Q166 170 156 96 Z" fill="#6A3A7A" />
        <Bust fill="#1E1626" collar={a} />
        <Face fill="#A9C77E" r={42} />
        <path d="M100 100 Q112 116 100 118" fill="none" stroke="#7E9E54" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 92 Q70 60 100 62 Q130 60 142 92 Q120 76 100 80 Q80 76 58 92 Z" fill="#6A3A7A" />
        <circle cx="124" cy="120" r="3" fill="#5E7E3A" />
        <path d="M34 72 Q100 48 166 72 Q100 88 34 72 Z" fill="#1E1626" />
        <path d="M66 66 Q84 40 88 8 Q120 24 134 66 Q100 76 66 66 Z" fill="#1E1626" />
        <path d="M70 58 Q100 68 130 58 L134 66 Q100 78 66 66 Z" fill={a} />
      </>
    ),
  },
  vampire: {
    label: "Vampire", group: "Le royaume", top: 54, eyes: { y: 96, iris: "#C41F33", brow: INK }, mouth: { y: 122, w: 11, color: "#5A0F1A" },
    art: (a) => (
      <>
        <path d="M22 206 L40 128 L78 170 L122 170 L160 128 L178 206 Z" fill={INK} />
        <path d="M40 128 L78 170 L70 180 Z M160 128 L122 170 L130 180 Z" fill={a} />
        <path d="M84 156 H116 L108 206 H92 Z" fill={IVORY} />
        <Face fill="#DAD6DE" />
        <path d="M54 96 Q50 48 100 48 Q150 48 146 96 Q136 70 118 70 L100 86 L82 70 Q64 70 54 96 Z" fill="#17141C" />
      </>
    ),
    front: () => <path d="M92 124 l3 9 l4 -8 M102 125 l4 8 l3 -9" fill="#FFFFFF" />,
  },
  ninja: {
    label: "Ninja", group: "Le royaume", top: 52, eyes: { y: 96 }, mouth: null,
    art: (a) => (
      <>
        <Bust fill="#1B1D26" />
        <circle cx="100" cy="98" r="48" fill="#232633" />
        <path d="M58 88 Q100 78 142 88 V106 Q100 114 58 106 Z" fill={SKIN} />
        <path d="M54 80 Q100 64 146 80 L144 90 Q100 76 56 90 Z" fill={a} />
        <path d="M144 80 Q168 78 180 96 Q164 92 152 94 Q168 104 170 122 Q154 104 144 90 Z" fill={a} />
      </>
    ),
  },
  viking: {
    label: "Viking", group: "Le royaume", top: 48, eyes: { y: 96 }, mouth: { y: 124, w: 9, color: "#7A2A1A" },
    art: (a) => (
      <>
        <Bust fill="#5A3A22" />
        <path d="M30 200 Q60 150 100 152 Q140 150 170 200" stroke="#D9C9A3" strokeWidth="14" fill="none" strokeLinecap="round" />
        <Face />
        <path d="M56 100 Q50 172 100 178 Q150 172 144 100 Q130 116 100 112 Q70 116 56 100 Z" fill={a} />
        <path d="M54 84 Q54 46 100 46 Q146 46 146 84 Q100 70 54 84 Z" fill={DARK_STEEL} />
        <path d="M54 84 Q100 70 146 84 L146 92 Q100 78 54 92 Z" fill={GOLD} />
        <Two><path d="M58 74 Q22 70 24 26 Q44 52 68 54 Z" fill={IVORY} /></Two>
      </>
    ),
  },
  pharaoh: {
    label: "Pharaon", group: "Le royaume", top: 48, eyes: { y: 98 }, mouth: { y: 122, w: 9, color: "#7A2A1A" },
    art: (a) => (
      <>
        <Bust fill="#D9B072" />
        <path d="M42 172 Q48 44 100 42 Q152 44 158 172 L132 176 Q140 110 100 72 Q60 110 68 176 Z" fill={GOLD} />
        <path d="M46 140 L68 146 M48 116 L66 124 M54 90 L72 100 M154 140 L132 146 M152 116 L134 124 M146 90 L128 100" stroke={a} strokeWidth="7" />
        <ellipse cx="100" cy="102" rx="36" ry="42" fill="#C98F5E" />
        <path d="M64 84 Q100 58 136 84 L136 74 Q100 46 64 74 Z" fill={GOLD} />
        <path d="M94 62 Q90 36 104 30 Q112 40 104 48 L106 62 Z" fill={a} />
        <path d="M94 142 H106 L103 172 H97 Z" fill="#2A3A6A" />
        <path d="M70 100 l-12 6 M130 100 l12 6" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  scholar: {
    label: "Savant fou", group: "Le royaume", top: 58, eyes: { y: 100 }, mouth: { y: 126, w: 12 },
    art: (a) => (
      <>
        <Bust fill={IVORY} collar={a} />
        <path d="M58 96 L30 92 L48 80 L28 62 L54 64 L48 38 L72 54 L82 26 L100 50 L118 26 L128 54 L152 38 L146 64 L172 62 L152 80 L170 92 L142 96 Q136 62 100 62 Q64 62 58 96 Z" fill="#D6D8DE" />
        <Face r={41} y={102} />
      </>
    ),
    front: () => (
      <g fill="#BFE3F5" fillOpacity=".3" stroke={DARK_STEEL} strokeWidth="4">
        <circle cx="82" cy="100" r="15" />
        <circle cx="118" cy="100" r="15" />
      </g>
    ),
  },
  astronaut: {
    label: "Astronaute", group: "Le royaume", top: 40, wide: 1.1, eyes: { y: 98 }, mouth: { y: 120, w: 10 },
    art: (a) => (
      <>
        <Bust fill="#E4E6EA" />
        <rect x="82" y="168" width="36" height="22" rx="4" fill="#3A4252" />
        <circle cx="92" cy="179" r="4" fill={a} />
        <path d="M102 179 h10" stroke={IVORY} strokeWidth="3" />
        <circle cx="100" cy="98" r="60" fill="#E4E6EA" />
        <rect x="52" y="60" width="96" height="78" rx="36" fill="#1A2436" />
        <Face r={33} y={102} />
        <path d="M66 82 Q70 68 88 66" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="5" fill="none" strokeLinecap="round" />
        <Two><rect x="34" y="86" width="12" height="26" rx="5" fill={a} /></Two>
      </>
    ),
  },
  /* ------------------------------------------------------------------ The beasts */
  fox: {
    label: "Renard", group: "Les bêtes", top: 60, eyes: { y: 98, dx: 20 }, mouth: { y: 132, w: 8 },
    art: () => (
      <>
        <Bust fill="#D9702A" />
        <path d="M74 156 Q100 200 126 156 Z" fill={IVORY} />
        <Two><path d="M52 90 L46 32 L88 62 Z" fill="#D9702A" /><path d="M56 72 L54 46 L74 62 Z" fill="#3A1E14" /></Two>
        <path d="M46 88 Q60 54 100 54 Q140 54 154 88 Q140 128 100 146 Q60 128 46 88 Z" fill="#E8843A" />
        <path d="M48 92 Q80 96 100 122 Q120 96 152 92 Q138 128 100 146 Q62 128 48 92 Z" fill={IVORY} />
        <ellipse cx="100" cy="120" rx="8" ry="6" fill={INK} />
      </>
    ),
  },
  wolf: {
    label: "Loup", group: "Les bêtes", top: 58, eyes: { y: 94, dx: 19, iris: "#F2C14E", brow: INK }, mouth: { y: 134, w: 9 },
    art: () => (
      <>
        <Bust fill="#4A5160" />
        <path d="M66 158 L82 184 L92 164 L100 190 L108 164 L118 184 L134 158 Z" fill="#AEB6C4" />
        <Two><path d="M54 86 L52 26 L88 60 Z" fill="#4A5160" /><path d="M60 68 L60 42 L76 60 Z" fill="#23262E" /></Two>
        <path d="M44 98 L56 66 Q100 44 144 66 L156 98 L138 112 L120 146 Q100 156 80 146 L62 112 Z" fill="#6A7284" />
        <path d="M84 104 Q100 96 116 104 L120 142 Q100 154 80 142 Z" fill="#C6CCD8" />
        <ellipse cx="100" cy="116" rx="10" ry="7" fill={INK} />
      </>
    ),
  },
  cat: {
    label: "Chat blanc", group: "Les bêtes", top: 58, eyes: { y: 98, dx: 19, iris: "#3E8E5A", r: 5 }, mouth: { y: 122, w: 7 },
    art: (a) => (
      <>
        <Bust fill="#F1ECE4" />
        <Two><path d="M54 88 L54 36 L88 60 Z" fill="#F1ECE4" /><path d="M60 72 L60 50 L76 62 Z" fill="#F0A9B8" /></Two>
        <ellipse cx="100" cy="100" rx="50" ry="44" fill="#F8F4EC" />
        <path d="M95 112 h10 l-5 6 Z" fill="#E87E96" />
        <path d="M44 106 L70 110 M44 118 L70 116 M156 106 L130 110 M156 118 L130 116" stroke="#B5B0A8" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M60 154 Q100 170 140 154 L138 164 Q100 180 62 164 Z" fill={a} />
        <circle cx="100" cy="172" r="7" fill={GOLD} />
      </>
    ),
  },
  owl: {
    label: "Hibou", group: "Les bêtes", top: 54, eyes: { y: 92, dx: 22, r: 7 }, mouth: null,
    art: (a) => (
      <>
        <path d="M34 206 Q30 60 100 52 Q170 60 166 206 Z" fill="#7A5636" />
        <path d="M64 206 Q62 134 100 130 Q138 134 136 206 Z" fill="#D9BE94" />
        <path d="M78 156 q8 8 16 0 M106 156 q8 8 16 0 M92 174 q8 8 16 0 M76 190 q8 8 16 0 M108 190 q8 8 16 0" stroke="#A07C50" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M44 74 L36 34 L82 58 Z M156 74 L164 34 L118 58 Z" fill="#5A3E26" />
        <circle cx="78" cy="92" r="25" fill={IVORY} />
        <circle cx="122" cy="92" r="25" fill={IVORY} />
        <circle cx="78" cy="92" r="15" fill={a} opacity=".55" />
        <circle cx="122" cy="92" r="15" fill={a} opacity=".55" />
        <path d="M92 106 H108 L100 126 Z" fill="#E8A040" />
      </>
    ),
  },
  bear: {
    label: "Ours", group: "Les bêtes", top: 52, eyes: { y: 92, dx: 19 }, mouth: { y: 128, w: 10 },
    art: () => (
      <>
        <Bust fill="#5A3A24" />
        <Two><circle cx="60" cy="58" r="18" fill="#6E4A2E" /><circle cx="60" cy="58" r="9" fill="#C99A6E" /></Two>
        <circle cx="100" cy="98" r="52" fill="#6E4A2E" />
        <ellipse cx="100" cy="120" rx="28" ry="23" fill="#C99A6E" />
        <ellipse cx="100" cy="108" rx="11" ry="8" fill={INK} />
      </>
    ),
  },
  panda: {
    label: "Panda", group: "Les bêtes", top: 50, eyes: { y: 96, dx: 21, iris: IVORY }, mouth: { y: 126, w: 8 },
    art: () => (
      <>
        <Bust fill="#1E1E22" />
        <Two><circle cx="58" cy="56" r="18" fill="#1E1E22" /></Two>
        <circle cx="100" cy="98" r="52" fill="#F4F1EA" />
        <Two><ellipse cx="78" cy="98" rx="14" ry="17" transform="rotate(24 78 98)" fill="#1E1E22" /></Two>
        <ellipse cx="100" cy="114" rx="8" ry="6" fill="#1E1E22" />
      </>
    ),
  },
  rabbit: {
    label: "Lapin", group: "Les bêtes", top: 66, eyes: { y: 104, dx: 19 }, mouth: { y: 126, w: 7 },
    art: (a) => (
      <>
        <Bust fill="#CFC5BA" />
        <Two><path d="M80 74 Q52 56 58 6 Q88 14 94 70 Z" fill="#DED5CA" /><path d="M80 66 Q64 48 66 20 Q82 30 87 64 Z" fill="#F0A9B8" /></Two>
        <circle cx="100" cy="106" r="45" fill="#EAE2D8" />
        <circle cx="72" cy="122" r="9" fill="#F0A9B8" opacity=".5" />
        <circle cx="128" cy="122" r="9" fill="#F0A9B8" opacity=".5" />
        <path d="M94 114 h12 l-6 7 Z" fill="#E87E96" />
        <path d="M70 158 L100 170 L130 158 L130 182 L100 170 L70 182 Z" fill={a} />
      </>
    ),
    front: () => <path d="M95 131 h4.5 v9 h-4.5 Z M100.500 131 h4.500 v9 h-4.500 Z" fill="#FFFFFF" />,
  },
  frog: {
    label: "Grenouille", group: "Les bêtes", top: 52, eyes: { y: 62, dx: 28, r: 6 }, mouth: { y: 114, w: 24, color: "#7A2A3A" },
    art: () => (
      <>
        <Bust fill="#4E8A3C" />
        <Two><circle cx="72" cy="62" r="22" fill="#63A64C" /><circle cx="72" cy="62" r="14" fill={IVORY} /></Two>
        <path d="M38 108 Q42 66 100 66 Q158 66 162 108 Q160 150 100 152 Q40 150 38 108 Z" fill="#63A64C" />
        <path d="M58 134 Q100 156 142 134 Q130 152 100 152 Q70 152 58 134 Z" fill="#B9DB8E" />
        <circle cx="92" cy="92" r="2.500" fill="#2E5A22" />
        <circle cx="108" cy="92" r="2.500" fill="#2E5A22" />
      </>
    ),
  },
  raven: {
    label: "Corbeau", group: "Les bêtes", top: 48, eyes: { y: 88, dx: 20, iris: "#F2C14E", r: 5 }, mouth: null,
    art: (a) => (
      <>
        <path d="M30 206 Q34 146 62 128 H138 Q166 146 170 206 Z" fill="#16181F" />
        <path d="M54 100 Q50 46 100 44 Q150 46 146 100 Q142 142 100 144 Q58 142 54 100 Z" fill="#242833" />
        <path d="M84 46 L78 22 L96 38 L102 16 L112 40 L126 26 L120 48 Z" fill="#242833" />
        <path d="M78 100 Q100 86 122 100 L100 150 Z" fill="#8E95A3" />
        <path d="M82 104 Q100 112 118 104" stroke="#555C6A" strokeWidth="3" fill="none" />
        <path d="M60 158 Q100 176 140 158" stroke={a} strokeWidth="7" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  lion: {
    label: "Lion", group: "Les bêtes", top: 46, wide: 1.1, eyes: { y: 94, dx: 18 }, mouth: { y: 130, w: 10 },
    art: () => (
      <>
        <path d="M100 26 L122 38 L146 36 L152 60 L172 76 L164 100 L172 126 L150 140 L142 164 L118 160 L100 176 L82 160 L58 164 L50 140 L28 126 L36 100 L28 76 L48 60 L54 36 L78 38 Z" fill="#A8541E" />
        <circle cx="100" cy="100" r="46" fill="#E8B25E" />
        <ellipse cx="100" cy="122" rx="24" ry="19" fill="#F6DDAE" />
        <path d="M90 106 h20 l-10 11 Z" fill="#5A2A14" />
      </>
    ),
  },
  shark: {
    label: "Requin", group: "Les bêtes", top: 44, eyes: { y: 88, dx: 28, r: 4.500 }, mouth: null,
    art: () => (
      <>
        <path d="M40 206 Q30 60 100 30 Q170 60 160 206 Z" fill="#5E7E96" />
        <path d="M100 42 L86 12 L118 24 Z" fill="#4A677C" />
        <path d="M56 206 Q54 122 100 108 Q146 122 144 206 Z" fill="#DCE6EC" />
        <path d="M64 128 Q100 106 136 128 Q100 162 64 128 Z" fill="#5A1420" />
        <path d="M66 127 l8 8 l5 -13 l8 12 l6 -15 l7 14 l7 -14 l6 15 l8 -12 l5 13 l8 -8 Q100 104 66 127 Z" fill="#FFFFFF" />
        <Two><path d="M42 142 l14 4 M41 154 l14 3 M41 166 l14 2" stroke="#3E5A6E" strokeWidth="3.500" strokeLinecap="round" /></Two>
      </>
    ),
  },
  /* ------------------------------------------------------------------ The creatures */
  dragon: {
    label: "Dragon", group: "Les créatures", top: 52, eyes: { y: 88, dx: 24, iris: "#F2C14E", r: 5.500, brow: INK }, mouth: { y: 134, w: 14, color: "#3A0F14" },
    art: (a) => (
      <>
        <Bust fill={a} />
        <path d="M80 158 h40 l-6 14 h-28 Z M84 178 h32 l-4 14 h-24 Z" fill="#F2DDAE" />
        <Two><path d="M66 66 Q34 48 40 8 Q62 34 88 50 Z" fill="#F2DDAE" /><path d="M48 98 L18 84 L32 104 L16 120 L50 116 Z" fill={a} opacity=".75" /></Two>
        <path d="M46 88 Q50 48 100 48 Q150 48 154 88 Q152 110 136 116 Q136 152 100 152 Q64 152 64 116 Q48 110 46 88 Z" fill={a} />
        <path d="M66 118 Q100 104 134 118 Q134 150 100 150 Q66 150 66 118 Z" fill="#000000" opacity=".14" />
        <circle cx="88" cy="116" r="4" fill={INK} />
        <circle cx="112" cy="116" r="4" fill={INK} />
        <path d="M100 48 l-7 16 h14 Z" fill="#F2DDAE" />
      </>
    ),
  },
  skull: {
    label: "Crâne", group: "Les créatures", top: 46, eyes: { y: 94, dx: 20, iris: "#FFB45E", r: 4.500 }, mouth: null,
    art: (a) => (
      <>
        <Bust fill="#16161A" />
        <path d="M48 92 Q48 42 100 42 Q152 42 152 92 Q152 116 134 124 V146 Q100 158 66 146 V124 Q48 116 48 92 Z" fill="#EDE6D8" />
        <Two><ellipse cx="80" cy="94" rx="15" ry="17" fill={INK} /></Two>
        <path d="M100 106 l-7 14 h14 Z" fill={INK} />
        <path d="M78 132 v16 M89 134 v18 M100 135 v18 M111 134 v18 M122 132 v16" stroke={INK} strokeWidth="3" />
        <path d="M120 46 L126 62 L118 70" stroke="#B5AC98" strokeWidth="3" fill="none" />
        <path d="M60 164 Q100 180 140 164" stroke={a} strokeWidth="8" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  pumpkin: {
    label: "Citrouille", group: "Les créatures", top: 58, wide: 1.1, eyes: { y: 96, dx: 24, iris: "#FFD35E", r: 6 }, mouth: null,
    art: () => (
      <>
        <Bust fill="#1E1A16" />
        <path d="M94 62 Q90 36 108 28 L116 36 Q106 44 108 62 Z" fill="#5E7E3A" />
        <ellipse cx="100" cy="108" rx="58" ry="48" fill="#D9701E" />
        <ellipse cx="100" cy="108" rx="34" ry="48" fill="#EE8A3A" />
        <ellipse cx="100" cy="108" rx="12" ry="48" fill="#F5A154" />
        <Two><path d="M62 104 L78 80 L92 104 Z" fill="#3A1408" /></Two>
        <path d="M60 120 L72 126 L78 118 L88 130 L100 120 L112 130 L122 118 L128 126 L140 120 Q132 148 100 148 Q68 148 60 120 Z" fill="#FFD35E" />
      </>
    ),
  },
  alien: {
    label: "Extraterrestre", group: "Les créatures", top: 42, eyes: { y: 100, dx: 22, iris: "#C8F5E8", r: 3.500 }, mouth: { y: 132, w: 6 },
    art: (a) => (
      <>
        <Bust fill="#26303A" collar={a} />
        <Two><path d="M80 52 Q70 30 58 22" stroke="#7FC7A0" strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="56" cy="20" r="7" fill={a} /></Two>
        <path d="M44 86 Q46 40 100 40 Q154 40 156 86 Q150 130 100 150 Q50 130 44 86 Z" fill="#8FD6AE" />
        <Two><ellipse cx="77" cy="100" rx="17" ry="12" transform="rotate(24 77 100)" fill={INK} /></Two>
      </>
    ),
  },
  slime: {
    label: "Gelée", group: "Les créatures", top: 54, eyes: { y: 108, dx: 18, r: 6 }, mouth: { y: 134, w: 12 },
    art: (a) => (
      <>
        <path d="M28 206 Q22 160 44 124 Q56 54 100 52 Q144 54 156 124 Q178 160 172 206 Z" fill={a} />
        <path d="M44 206 Q38 160 60 122 Q72 78 100 74" stroke="#FFFFFF" strokeOpacity=".25" strokeWidth="10" fill="none" strokeLinecap="round" />
        <circle cx="140" cy="150" r="9" fill="#FFFFFF" opacity=".25" />
        <circle cx="126" cy="172" r="5" fill="#FFFFFF" opacity=".25" />
        <circle cx="62" cy="170" r="6" fill="#FFFFFF" opacity=".2" />
      </>
    ),
  },
  octopus: {
    label: "Pieuvre", group: "Les créatures", top: 40, wide: 1.05, eyes: { y: 96, dx: 20, r: 6 }, mouth: { y: 122, w: 7 },
    art: (a) => (
      <>
        <path d="M60 126 Q20 140 26 180 Q30 198 44 186 M76 140 Q50 170 62 200 M100 144 V204 M124 140 Q150 170 138 200 M140 126 Q180 140 174 180 Q170 198 156 186" stroke={a} strokeWidth="18" fill="none" strokeLinecap="round" />
        <path d="M46 94 Q46 36 100 36 Q154 36 154 94 Q154 148 100 148 Q46 148 46 94 Z" fill={a} />
        <g fill="#FFFFFF" opacity=".28"><circle cx="72" cy="60" r="7" /><circle cx="88" cy="50" r="4" /><circle cx="130" cy="66" r="5" /></g>
      </>
    ),
  },
  ghost: {
    label: "Spectre", group: "Les créatures", top: 44, eyes: { y: 92, dx: 18, r: 7 }, mouth: { y: 120, w: 9 },
    art: (a) => (
      <>
        <path d="M46 196 V98 Q46 42 100 42 Q154 42 154 98 V196 L136 180 L118 198 L100 180 L82 198 L64 180 Z" fill="#E9EEF6" opacity=".94" />
        <path d="M62 160 Q100 178 138 160" stroke={a} strokeWidth="5" strokeDasharray="9 6" fill="none" />
        <circle cx="70" cy="110" r="8" fill={a} opacity=".4" />
        <circle cx="130" cy="110" r="8" fill={a} opacity=".4" />
      </>
    ),
  },
  /* ------------------------------------------------------------------ The machines */
  robot: {
    label: "Robot", group: "Les machines", top: 52, eyes: { y: 94, dx: 20, iris: "#7FE3FF", r: 7 }, mouth: null,
    art: (a) => (
      <>
        <path d="M40 206 V168 Q40 158 52 158 H148 Q160 158 160 168 V206 Z" fill="#59616E" />
        <rect x="84" y="142" width="32" height="20" fill="#3A404A" />
        <path d="M100 54 V30" stroke={DARK_STEEL} strokeWidth="5" />
        <circle cx="100" cy="26" r="8" fill={a} />
        <rect x="48" y="52" width="104" height="94" rx="18" fill="#9AA3B0" />
        <rect x="60" y="72" width="80" height="42" rx="12" fill="#14181F" />
        <rect x="74" y="124" width="52" height="12" rx="4" fill="#14181F" />
        <path d="M84 124 v12 M94 124 v12 M104 124 v12 M114 124 v12" stroke="#9AA3B0" strokeWidth="3" />
        <Two><rect x="36" y="82" width="12" height="30" rx="4" fill={a} /></Two>
        <circle cx="100" cy="182" r="9" fill={a} />
      </>
    ),
  },
  automaton: {
    label: "Automate", group: "Les machines", top: 54, eyes: { y: 96, dx: 18, iris: "#3A2410" }, mouth: { y: 120, w: 9, color: "#5A3416" },
    art: (a) => (
      <>
        <Bust fill="#6E4A22" collar="#C99A4E" />
        <Face fill="#D9AE62" r={46} />
        <path d="M100 52 V144 M56 98 H72 M128 98 H144" stroke="#A87A34" strokeWidth="3" />
        <path d="M84 116 V142 M116 116 V142" stroke="#8A5E22" strokeWidth="3" />
        <g fill="#8A5E22"><circle cx="66" cy="72" r="3.500" /><circle cx="134" cy="72" r="3.500" /><circle cx="70" cy="128" r="3.500" /><circle cx="130" cy="128" r="3.500" /></g>
        {/* A gear at work on the temple, and the key in its back */}
        <g transform="translate(146 74)">
          <g stroke={a} strokeWidth="8"><path d="M0 -19 V19 M-19 0 H19 M-13.500 -13.500 L13.500 13.500 M13.500 -13.500 L-13.500 13.500" /></g>
          <circle r="13" fill={a} />
          <circle r="5" fill="#2A1A0C" />
        </g>
        <path d="M34 164 h-12 M12 152 q-8 12 0 24 q14 -12 0 -24 Z" stroke="#C99A4E" strokeWidth="6" fill="none" />
      </>
    ),
  },
  screen: {
    label: "Vieille télé", group: "Les machines", top: 50, wide: 1.15, eyes: { y: 94, dx: 18, iris: "#0E2A1E", r: 7 }, mouth: { y: 118, w: 11, color: "#0E2A1E" },
    art: (a) => (
      <>
        <Bust fill="#2A2A30" collar={a} />
        <path d="M100 50 L74 18 M100 50 L128 14" stroke={STEEL} strokeWidth="4" strokeLinecap="round" />
        <rect x="42" y="48" width="116" height="100" rx="16" fill="#7A4E2E" />
        <rect x="52" y="58" width="96" height="80" rx="20" fill="#A9E8C6" />
        <path d="M54 74 H146 M54 88 H146 M54 102 H146 M54 116 H146 M54 130 H146" stroke="#0E2A1E" strokeOpacity=".1" strokeWidth="4" />
        <path d="M62 72 Q74 64 92 64" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  /* ------------------------------------------------------------------ The pieces */
  pawn: {
    label: "Pion", group: "Les pièces", top: 46, eyes: { y: 80, dx: 14 }, mouth: { y: 98, w: 8 },
    art: (a) => (
      <>
        <path d="M44 206 Q50 176 78 164 Q90 142 86 120 H114 Q110 142 122 164 Q150 176 156 206 Z" fill={a} />
        <rect x="70" y="114" width="60" height="13" rx="6.500" fill={a} />
        <circle cx="100" cy="82" r="38" fill={a} />
        <path d="M76 66 Q84 52 100 52" stroke="#FFFFFF" strokeOpacity=".45" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M44 206 Q50 176 78 164 H122 Q150 176 156 206 Z" fill="#000000" opacity=".12" />
      </>
    ),
  },
  rook: {
    label: "Tour", group: "Les pièces", top: 46, wide: 1.1, eyes: { y: 104, dx: 17 }, mouth: { y: 126, w: 10 },
    art: (a) => (
      <>
        <path d="M48 46 H66 V60 H84 V46 H116 V60 H134 V46 H152 V84 L140 94 V160 L160 180 V206 H40 V180 L60 160 V94 L48 84 Z" fill={a} />
        <path d="M60 94 H140 M56 164 H144" stroke="#000000" strokeOpacity=".2" strokeWidth="5" />
        <path d="M66 72 h16 M96 72 h20 M128 72 h12 M70 146 h14 M112 148 h18" stroke="#000000" strokeOpacity=".16" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  horse: {
    label: "Cavalier", group: "Les pièces", top: 44, eyes: { y: 84, dx: 21 }, mouth: { y: 140, w: 9 },
    art: (a) => (
      <>
        <Bust fill={a} />
        <Two><path d="M64 66 L60 22 L88 50 Z" fill={a} /></Two>
        <path d="M100 30 Q90 52 100 80 Q110 52 100 30 Z M84 44 Q82 62 96 74 M116 44 Q118 62 104 74" fill="#2A1A14" stroke="#2A1A14" strokeWidth="8" strokeLinecap="round" />
        <path d="M58 82 Q60 50 100 50 Q140 50 142 82 L132 128 Q130 160 100 160 Q70 160 68 128 Z" fill={a} />
        <path d="M70 124 Q100 110 130 124 Q130 158 100 158 Q70 158 70 124 Z" fill="#000000" opacity=".16" />
        <circle cx="88" cy="128" r="4" fill={INK} />
        <circle cx="112" cy="128" r="4" fill={INK} />
        <path d="M100 42 Q88 58 94 76 H106 Q112 58 100 42 Z" fill="#2A1A14" />
      </>
    ),
  },
  bishop: {
    label: "Fou", group: "Les pièces", top: 30, wide: 0.8, eyes: { y: 104, dx: 16 }, mouth: { y: 126, w: 8 },
    art: (a) => (
      <>
        <path d="M46 206 Q52 172 76 160 H124 Q148 172 154 206 Z" fill={a} />
        <rect x="64" y="148" width="72" height="14" rx="7" fill={a} />
        <path d="M100 26 Q152 78 142 122 Q136 150 100 150 Q64 150 58 122 Q48 78 100 26 Z" fill={a} />
        <circle cx="100" cy="24" r="8" fill={a} />
        <path d="M108 46 L124 82" stroke={INK} strokeWidth="7" strokeLinecap="round" opacity=".65" />
        <path d="M46 206 Q52 172 76 160 H124 Q148 172 154 206 Z" fill="#000000" opacity=".12" />
      </>
    ),
  },
};

interface Extra {
  label: string;
  /** A hat is drawn around (0, 0), the top of the skull; an accessory gets the head */
  art: (accent: string) => ReactNode;
}
export const HATS: Record<string, Extra> = {
  none: { label: "Rien", art: () => null },
  crown: { label: "Couronne", art: (a) => <><path d="M-36 10 L-42 -22 L-20 -6 L0 -30 L20 -6 L42 -22 L36 10 Q0 0 -36 10 Z" fill={GOLD} stroke="#A87E1E" strokeWidth="2.500" strokeLinejoin="round" /><circle cy="-8" r="5" fill={a} /></> },
  top: { label: "Haut-de-forme", art: (a) => <><path d="M-52 8 Q0 -6 52 8 Q0 20 -52 8 Z" fill="#17171A" /><path d="M-32 6 L-35 -42 Q0 -50 35 -42 L32 6 Q0 14 -32 6 Z" fill="#17171A" /><path d="M-33 -8 Q0 0 33 -8 L32 5 Q0 13 -32 5 Z" fill={a} /></> },
  wizard: { label: "Magicien", art: (a) => <><path d="M-52 10 Q0 -10 52 10 Q0 24 -52 10 Z" fill={a} /><path d="M-32 6 Q-12 -24 10 -56 Q12 -34 32 6 Q0 14 -32 6 Z" fill={a} /><path d="M-10 -8 l3 6 6 1 -5 4 1 7 -5 -4 -6 4 2 -7 -5 -4 6 -1 Z M12 -24 l2 4 4 1 -3 3 1 4 -4 -2 -3 2 1 -4 -3 -3 4 -1 Z" fill="#FFF3C9" /></> },
  party: { label: "Fête", art: (a) => <><path d="M-24 8 L4 -48 L28 8 Q0 16 -24 8 Z" fill={a} /><path d="M-15 -10 L20 -6 M-6 -28 L14 -26" stroke="#FFF" strokeWidth="6" strokeOpacity=".75" /><circle cx="4" cy="-50" r="8" fill={GOLD} /></> },
  beanie: { label: "Bonnet", art: (a) => <><path d="M-44 14 Q-44 -32 0 -32 Q44 -32 44 14 Z" fill={a} /><path d="M-47 6 Q0 -8 47 6 V20 Q0 6 -47 20 Z" fill={IVORY} /><circle cy="-36" r="10" fill={IVORY} /></> },
  cap: { label: "Casquette", art: (a) => <><path d="M-42 10 Q-40 -30 0 -30 Q40 -30 42 10 Q0 -2 -42 10 Z" fill={a} /><path d="M10 6 Q58 -2 74 16 Q44 16 12 14 Z" fill="#17171A" /><circle cy="-30" r="4" fill="#17171A" /></> },
  chef: { label: "Toque", art: () => <><path d="M-34 -14 Q-56 -28 -40 -46 Q-28 -58 -16 -48 Q0 -66 16 -48 Q28 -58 40 -46 Q56 -28 34 -14 V10 Q0 18 -34 10 Z" fill="#F4F1EA" /><path d="M-34 -4 Q0 4 34 -4" stroke="#CFC8BA" strokeWidth="3" fill="none" /></> },
  halo: { label: "Auréole", art: () => <ellipse cy="-20" rx="34" ry="10" fill="none" stroke="#FFE08A" strokeWidth="7" /> },
  horns: { label: "Cornes", art: (a) => <><path d="M-24 6 Q-52 -6 -42 -42 Q-32 -20 -10 -4 Z" fill={a} /><path d="M24 6 Q52 -6 42 -42 Q32 -20 10 -4 Z" fill={a} /></> },
  flower: { label: "Fleur", art: (a) => <g transform="translate(30 4)"><g fill={a}><circle cy="-12" r="9" /><circle cx="11" cy="-4" r="9" /><circle cx="7" cy="9" r="9" /><circle cx="-7" cy="9" r="9" /><circle cx="-11" cy="-4" r="9" /></g><circle r="7" fill={GOLD} /></g> },
  laurel: { label: "Laurier", art: () => <g fill="#8CC06A">{[-1, 1].map((s) => [0, 1, 2, 3].map((i) => <ellipse key={`${s}${i}`} cx={s * (46 - i * 11)} cy={14 - i * 9} rx="11" ry="5" transform={`rotate(${s * (62 - i * 14)} ${s * (46 - i * 11)} ${14 - i * 9})`} />))}</g> },
  phones: { label: "Casque audio", art: (a) => <><path d="M-52 50 Q-56 -12 0 -12 Q56 -12 52 50" fill="none" stroke="#17171A" strokeWidth="9" /><rect x="-64" y="34" width="20" height="34" rx="9" fill={a} /><rect x="44" y="34" width="20" height="34" rx="9" fill={a} /></> },
};
export const ITEMS: Record<string, { label: string; art: (h: Head, accent: string) => ReactNode }> = {
  none: { label: "Rien", art: () => null },
  glasses: { label: "Lunettes", art: ({ eyes: { y, dx = 17 } }) => <g fill="none" stroke={INK} strokeWidth="4.500"><circle cx={100 - dx} cy={y} r="14" /><circle cx={100 + dx} cy={y} r="14" /><path d={`M${100 - dx + 14} ${y} H${100 + dx - 14}`} /></g> },
  shades: { label: "Lunettes noires", art: ({ eyes: { y, dx = 17 } }) => <g fill="#0B0B0D"><path d={`M${100 - dx - 17} ${y - 10} H${100 + dx + 17} L${100 + dx + 13} ${y + 9} Q${100 + dx} ${y + 15} ${100 + 6} ${y + 2} H${100 - 6} Q${100 - dx} ${y + 15} ${100 - dx - 13} ${y + 9} Z`} /><path d={`M${100 - dx - 8} ${y - 5} l8 0 l-7 9 Z M${100 + dx - 6} ${y - 5} l8 0 l-7 9 Z`} fill="#FFF" opacity=".35" /></g> },
  monocle: { label: "Monocle", art: ({ eyes: { y, dx = 17 } }) => <g fill="none" stroke={GOLD} strokeWidth="4"><circle cx={100 + dx} cy={y} r="14" /><path d={`M${100 + dx + 12} ${y + 8} Q${100 + dx + 24} ${y + 40} ${100 + dx + 8} ${y + 66}`} strokeWidth="2.500" /></g> },
  patch: { label: "Bandeau", art: ({ eyes: { y, dx = 17 } }) => <><path d={`M${100 - dx - 32} ${y + 2} L${100 + dx + 30} ${y - 22}`} stroke={INK} strokeWidth="4.500" /><circle cx={100 - dx} cy={y} r="14" fill={INK} /></> },
  scar: { label: "Cicatrice", art: ({ eyes: { y, dx = 17 } }) => <path d={`M${100 + dx - 6} ${y - 22} L${100 + dx + 6} ${y + 22} M${100 + dx - 9} ${y - 10} l12 -4 M${100 + dx - 3} ${y + 12} l12 -4`} stroke="#A8323E" strokeWidth="4" strokeLinecap="round" /> },
  moustache: { label: "Moustache", art: ({ mouth, eyes }) => { const y = (mouth?.y ?? eyes.y + 28) - 7; return <path d={`M100 ${y} Q88 ${y - 9} 74 ${y + 1} Q66 ${y + 6} 60 ${y - 4} Q62 ${y + 14} 80 ${y + 11} Q94 ${y + 10} 100 ${y + 4} Q106 ${y + 10} 120 ${y + 11} Q138 ${y + 14} 140 ${y - 4} Q134 ${y + 6} 126 ${y + 1} Q112 ${y - 9} 100 ${y} Z`} fill="#2A1A14" />; } },
  bow: { label: "Nœud papillon", art: (_h, a) => <><path d="M100 166 L68 150 V186 Z M100 166 L132 150 V186 Z" fill={a} stroke={INK} strokeOpacity=".35" strokeWidth="2" /><rect x="92" y="158" width="16" height="17" rx="4" fill={a} stroke={INK} strokeOpacity=".35" strokeWidth="2" /></> },
  scarf: { label: "Écharpe", art: (_h, a) => <><path d="M52 150 Q100 172 148 150 L150 168 Q100 190 50 168 Z" fill={a} /><path d="M124 168 l12 34 l18 -4 l-12 -34 Z" fill={a} /><path d="M66 158 v14 M84 164 v14 M104 166 v14" stroke="#FFF" strokeOpacity=".35" strokeWidth="6" /></> },
  medal: { label: "Médaille", art: (_h, a) => <><path d="M78 150 L100 178 L122 150" stroke={a} strokeWidth="9" fill="none" /><circle cx="100" cy="182" r="14" fill={GOLD} stroke="#A87E1E" strokeWidth="2.500" /><path d="M100 173 l3 6 6 1 -4.500 4 1 6.500 -5.500 -3 -5.500 3 1 -6.500 -4.500 -4 6 -1 Z" fill="#FFF3C9" /></> },
  sword: { label: "Épée", art: () => <g transform="rotate(24 160 130)"><path d="M156 150 V62 L162 48 L168 62 V150 Z" fill="#D9DDE3" stroke={DARK_STEEL} strokeWidth="1.500" /><path d="M144 150 H180" stroke={GOLD} strokeWidth="8" strokeLinecap="round" /><path d="M162 154 V178" stroke="#5A3A22" strokeWidth="8" strokeLinecap="round" /></g> },
  cup: { label: "Café", art: (_h, a) => <g transform="translate(126 144)"><path d="M0 8 H38 L34 44 H4 Z" fill={a} /><path d="M37 15 q15 0 13 11 q-2 9 -15 9" stroke={a} strokeWidth="5" fill="none" /><path d="M11 0 q-5 -7 0 -13 M25 0 q-5 -7 0 -13" stroke={IVORY} strokeOpacity=".75" strokeWidth="3.500" fill="none" strokeLinecap="round" /></g> },
};

const pick = <T,>(set: Record<string, T>, id: string, or: string): T => set[id] ?? set[or]!;

export function BotFace({ look, mood = "neutral", className = "w-9 h-9", label }: { look: BotLook; mood?: Mood; className?: string; label?: string }) {
  const h = pick(HEADS, look.head, "robot");
  const c = colorOf(look.color);
  const hat = pick(HATS, look.hat, "none");
  const item = pick(ITEMS, look.item, "none");
  return (
    <span className={`${className} shrink-0 block`} role={label ? "img" : undefined} aria-label={label}>
      <Medallion bg={c.bg} glow={c.glow} ring={c.accent}>
        {h.art(c.accent)}
        <Eyes y={h.eyes.y} dx={h.eyes.dx} iris={h.eyes.iris} r={h.eyes.r} angryBrow={h.eyes.brow} mood={mood} />
        {h.mouth && <Mouth y={h.mouth.y} w={h.mouth.w} color={h.mouth.color} mood={mood} />}
        {h.front?.(c.accent)}
        {item.art(h, c.accent)}
        <g transform={`translate(100 ${h.top}) scale(${h.wide ?? 1})`}>{hat.art(c.accent)}</g>
      </Medallion>
    </span>
  );
}

const any = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)]!;
export const randomLook = (): BotLook => ({
  head: any(Object.keys(HEADS)),
  color: any(Object.keys(BOT_COLORS)),
  hat: Math.random() < 0.55 ? any(Object.keys(HATS)) : "none",
  item: Math.random() < 0.5 ? any(Object.keys(ITEMS)) : "none",
});
