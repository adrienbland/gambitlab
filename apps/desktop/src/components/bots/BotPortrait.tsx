import type { ReactNode } from "react";
import type { BotPlaystyle } from "@gambitlab/protocol";
import type { Mood } from "../story/chapter1";
import { Eyes, Medallion, Mouth } from "../story/portraits";
import { personaOf, tierOf, type BotTier } from "./personas";

/**
 * The seven residents of the domain, one per bot style, in the story's flat medallion style.
 * The outfit follows the bot's Elo: apprentice (plain), confirmed (one accessory), master (red
 * piping and a small chrome crown).
 */

const SKIN = "#E8C4A8";

/** Master's touch: a small chrome crown at the top of the medallion */
function MasterCrown() {
  return (
    <g transform="translate(76 10)">
      <path d="M2 26 L0 6 L12 16 L24 2 L36 16 L48 6 L46 26 Z" fill="#D9DDE3" stroke="#7A808A" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="24" cy="3" r="3" fill="#D7263D" />
    </g>
  );
}

/** Master's piping: a red line along the collar */
const Piping = ({ d }: { d: string }) => <path d={d} fill="none" stroke="#D7263D" strokeWidth="4" strokeLinecap="round" />;

function Margaux({ mood, tier }: { mood: Mood; tier: BotTier }) {
  return (
    <Medallion bg="#2B1A22" glow="#8A3A52" ring={tier === "master" ? "#D7263D" : undefined}>
      <path d="M28 200 Q34 150 100 146 Q166 150 172 200 Z" fill={tier === "master" ? "#141416" : "#F2EDE3"} />
      <path d="M70 200 L74 160 Q100 168 126 160 L130 200 Z" fill="#1A1A1E" />
      {tier === "master" && <Piping d="M40 168 Q100 150 160 168" />}
      <circle cx="100" cy="96" r="42" fill={SKIN} />
      <path d="M58 92 Q56 52 100 50 Q144 52 142 92 Q132 66 100 66 Q70 66 58 92 Z" fill="#5A2E1E" />
      <circle cx="100" cy="46" r="16" fill="#5A2E1E" />
      <Eyes y={96} mood={mood} r={3.8} />
      <Mouth y={120} mood={mood} w={9} color="#8A2A3A" />
      {/* Her glass: empty, then a corkscrew, then red wine */}
      <g transform="translate(140 132)">
        <path d="M0 0 h22 Q22 18 11 22 Q0 18 0 0 Z" fill="#F2EDE3" fillOpacity="0.35" stroke="#F2EDE3" strokeWidth="2" />
        {tier === "master" && <path d="M2 6 h18 Q18 18 11 20 Q4 18 2 6 Z" fill="#7A1F2B" />}
        <path d="M11 22 v16 M3 40 h16" stroke="#F2EDE3" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {tier !== "apprentice" && <path d="M40 176 l14 -14 M44 166 l6 6" stroke="#C8CCD2" strokeWidth="4" strokeLinecap="round" />}
      {tier === "master" && <MasterCrown />}
    </Medallion>
  );
}

function Brutus({ mood, tier }: { mood: Mood; tier: BotTier }) {
  return (
    <Medallion bg="#1A1412" glow="#7A2A1A" ring={tier === "master" ? "#D7263D" : undefined}>
      {/* Big black dog: ears, head, muzzle */}
      <path d="M48 70 Q40 40 64 46 Q70 62 70 80 Z M152 70 Q160 40 136 46 Q130 62 130 80 Z" fill="#141414" />
      <circle cx="100" cy="100" r="50" fill="#232323" />
      <ellipse cx="100" cy="126" rx="30" ry="22" fill="#3A3330" />
      <ellipse cx="100" cy="112" rx="10" ry="7" fill="#0A0A0A" />
      <Eyes y={92} dx={20} mood={mood} r={4.4} iris="#E8A040" angryBrow="#E8A040" />
      {mood === "happy" || mood === "neutral" ? (
        <path d="M84 132 Q100 142 116 132" stroke="#0A0A0A" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <Mouth y={134} mood={mood} w={8} color="#0A0A0A" />
      )}
      {/* Fangs */}
      <path d="M90 134 l3 8 l3 -7 M104 135 l3 7 l3 -8" fill="#F2EDE3" />
      {/* Studded collar, red from Confirmed on */}
      <path d="M52 156 Q100 176 148 156 L150 170 Q100 190 50 170 Z" fill={tier === "apprentice" ? "#5A3A22" : "#D7263D"} />
      {[64, 82, 100, 118, 136].map((x) => (
        <circle key={x} cx={x} cy={168 + Math.abs(x - 100) * -0.08} r="3.2" fill="#D9DDE3" />
      ))}
      {tier === "master" && <MasterCrown />}
    </Medallion>
  );
}

function Petronille({ mood, tier }: { mood: Mood; tier: BotTier }) {
  return (
    <Medallion bg="#1C1A24" glow="#4A4A6A" ring={tier === "master" ? "#D7263D" : undefined}>
      <path d="M26 200 Q32 148 100 144 Q168 148 174 200 Z" fill="#2E2A3A" />
      {/* Lace collar */}
      <path d="M62 150 Q100 176 138 150 Q132 164 120 166 Q110 176 100 170 Q90 176 80 166 Q68 164 62 150 Z" fill="#F2EDE3" />
      {tier === "master" && <Piping d="M56 156 Q100 182 144 156" />}
      <circle cx="100" cy="96" r="42" fill="#E6C2A6" />
      <path d="M56 96 Q52 50 100 48 Q148 50 144 96 Q140 70 100 68 Q60 70 56 96 Z" fill="#C9C4BC" />
      <circle cx="100" cy="50" r="14" fill="#C9C4BC" />
      <Eyes y={98} mood={mood} r={3.4} />
      <path d="M80 86 Q88 82 94 86 M106 86 Q112 82 120 86" stroke="#9A948A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Mouth y={122} mood={mood} w={8} color="#7A3A3A" />
      {/* Key ring: one key, then three */}
      <g transform="translate(140 150)" stroke="#E8A040" strokeWidth="3" fill="none">
        <circle cx="10" cy="10" r="9" />
        <path d="M10 19 v18 M10 30 h6 M10 35 h5" strokeLinecap="round" />
        {tier !== "apprentice" && <path d="M18 16 l12 14 M26 26 l4 -3" strokeLinecap="round" />}
        {tier !== "apprentice" && <path d="M2 16 l-10 16 M-6 26 l-4 -3" strokeLinecap="round" />}
      </g>
      {tier === "master" && <MasterCrown />}
    </Medallion>
  );
}

function Fripon({ mood, tier }: { mood: Mood; tier: BotTier }) {
  return (
    <Medallion bg="#141A14" glow="#4A6A2A" ring={tier === "master" ? "#D7263D" : undefined}>
      {/* Black cat: ears, head, almond yellow eyes, sly smile */}
      <path d="M50 84 L54 36 L84 62 Z M150 84 L146 36 L116 62 Z" fill="#141414" />
      <path d="M58 76 L60 50 L76 64 Z M142 76 L140 50 L124 64 Z" fill="#5A2E3A" />
      <ellipse cx="100" cy="106" rx="54" ry="48" fill="#1E1E1E" />
      <path d="M20 200 Q30 150 100 150 Q170 150 180 200 Z" fill="#1A1A1A" />
      {mood === "happy" ? (
        <g stroke="#F5C542" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M70 98 Q80 90 90 98" />
          <path d="M110 98 Q120 90 130 98" />
        </g>
      ) : (
        <g>
          <ellipse cx="80" cy="98" rx={mood === "surprised" ? 11 : 10} ry={mood === "surprised" ? 11 : 7} fill="#F5C542" />
          <ellipse cx="120" cy="98" rx={mood === "surprised" ? 11 : 10} ry={mood === "surprised" ? 11 : 7} fill="#F5C542" />
          <ellipse cx="80" cy="98" rx="2.4" ry={mood === "surprised" ? 8 : 6} fill="#0A0A0A" />
          <ellipse cx="120" cy="98" rx="2.4" ry={mood === "surprised" ? 8 : 6} fill="#0A0A0A" />
        </g>
      )}
      <path d="M96 114 h8 l-4 5 Z" fill="#F06FA8" />
      <path d={mood === "worried" ? "M88 130 Q100 124 112 130" : "M86 124 Q94 132 100 124 Q106 132 116 122"} stroke="#9A9A9A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M60 118 h-22 M60 124 h-20 M140 118 h22 M140 124 h20" stroke="#6A6A6A" strokeWidth="2" />
      {/* Bow tie from Confirmed on */}
      {tier !== "apprentice" && <path d="M86 156 L100 164 L114 156 L114 172 L100 164 L86 172 Z" fill={tier === "master" ? "#D7263D" : "#F5C542"} />}
      {tier === "master" && <MasterCrown />}
    </Medallion>
  );
}

function Cyprien({ mood, tier }: { mood: Mood; tier: BotTier }) {
  return (
    <Medallion bg="#17202A" glow="#3A5A7A" ring={tier === "master" ? "#D7263D" : undefined}>
      <path d="M30 200 Q36 150 100 146 Q164 150 170 200 Z" fill="#3A4A5A" />
      <path d="M86 150 L100 176 L114 150 Z" fill="#F2EDE3" />
      {tier === "master" && <Piping d="M48 164 Q100 150 152 164" />}
      <ellipse cx="100" cy="94" rx="36" ry="44" fill={SKIN} />
      <path d="M64 86 Q60 48 100 46 Q140 48 136 86 Q128 62 100 62 Q74 62 64 86 Z" fill="#3A2A1C" />
      <Eyes y={94} dx={15} mood={mood} r={3.2} />
      {/* Long glasses */}
      <g fill="#F2EDE3" fillOpacity="0.1" stroke="#C8CCD2" strokeWidth="2.5">
        <rect x="72" y="86" width="22" height="15" rx="4" />
        <rect x="106" y="86" width="22" height="15" rx="4" />
        <path d="M94 92 h12" fill="none" />
      </g>
      <Mouth y={122} mood={mood} w={8} color="#6B3A2A" />
      {/* Books: one, then a pile */}
      <g transform="translate(28 150)">
        <rect x="0" y="16" width="34" height="10" rx="2" fill="#7A1F2B" />
        {tier !== "apprentice" && <rect x="3" y="6" width="30" height="10" rx="2" fill="#2F6B8A" />}
        {tier !== "apprentice" && <rect x="1" y="-4" width="32" height="10" rx="2" fill="#B8860B" />}
      </g>
      {tier === "master" && <MasterCrown />}
    </Medallion>
  );
}

function Agathe({ mood, tier }: { mood: Mood; tier: BotTier }) {
  return (
    <Medallion bg="#22180F" glow="#8A5A2A" ring={tier === "master" ? "#D7263D" : undefined}>
      <path d="M20 200 Q28 140 100 138 Q172 140 180 200 Z" fill="#F2EDE3" />
      {tier === "master" && <Piping d="M36 170 Q100 150 164 170" />}
      <circle cx="100" cy="100" r="48" fill="#E9BFA0" />
      <circle cx="74" cy="114" r="9" fill="#F0A090" opacity="0.6" />
      <circle cx="126" cy="114" r="9" fill="#F0A090" opacity="0.6" />
      {/* Chef's hat */}
      <path d="M58 66 Q50 30 76 34 Q84 14 104 22 Q124 12 132 34 Q156 32 144 66 Z" fill="#FFFFFF" stroke="#D8D2C6" strokeWidth="2" />
      <rect x="58" y="60" width="86" height="12" rx="3" fill="#FFFFFF" stroke="#D8D2C6" strokeWidth="2" />
      <Eyes y={98} mood={mood} r={3.6} />
      <Mouth y={124} mood={mood} w={10} color="#7A2A2A" />
      {/* Ladle, a steaming pot from Confirmed on */}
      <g transform="translate(148 120)">
        <path d="M6 0 v46" stroke="#C8CCD2" strokeWidth="4" strokeLinecap="round" />
        <path d="M-4 46 Q6 60 16 46 Z" fill="#C8CCD2" />
      </g>
      {tier !== "apprentice" && (
        <g transform="translate(24 160)">
          <rect x="0" y="8" width="36" height="22" rx="4" fill="#3A3A40" />
          <path d="M8 4 q4 -8 0 -14 M18 4 q4 -8 0 -14 M28 4 q4 -8 0 -14" stroke="#F2EDE3" strokeOpacity="0.6" strokeWidth="2" fill="none" />
        </g>
      )}
      {tier === "master" && <MasterCrown />}
    </Medallion>
  );
}

function Zephyr({ mood, tier }: { mood: Mood; tier: BotTier }) {
  return (
    <Medallion bg="#141822" glow="#6A7AAA" ring={tier === "master" ? "#D7263D" : undefined}>
      {/* A little sheet ghost floating */}
      <path d="M52 190 L52 96 Q52 44 100 44 Q148 44 148 96 L148 190 L134 176 L120 190 L106 176 L92 190 L78 176 L64 190 Z" fill="#F2EDE3" />
      <Eyes y={96} dx={18} mood={mood} r={6} />
      <circle cx="72" cy="114" r="8" fill="#F06FA8" opacity="0.55" />
      <circle cx="128" cy="114" r="8" fill="#F06FA8" opacity="0.55" />
      <Mouth y={126} mood={mood} w={10} />
      {/* A tiny scarf from Confirmed on */}
      {tier !== "apprentice" && <path d="M60 150 Q100 162 140 150 L142 160 Q100 174 58 160 Z M120 158 l10 26 l10 -4 l-6 -24 Z" fill={tier === "master" ? "#D7263D" : "#4FA3E0"} />}
      {tier === "master" && <MasterCrown />}
    </Medallion>
  );
}

const ART: Record<BotPlaystyle, (p: { mood: Mood; tier: BotTier }) => ReactNode> = {
  human_balanced: Margaux,
  aggressive: Brutus,
  defensive: Petronille,
  tricky: Fripon,
  positional: Cyprien,
  grinder: Agathe,
  chaotic: Zephyr,
};

/** A bot's portrait: its character by style, its outfit by Elo, its mood by the game */
export function BotPortrait({
  playstyle,
  elo,
  mood = "neutral",
  className = "w-9 h-9",
}: {
  playstyle: BotPlaystyle;
  elo: number;
  mood?: Mood;
  className?: string;
}) {
  const Art = ART[playstyle] ?? Margaux;
  const p = personaOf(playstyle);
  return (
    <span className={`${className} shrink-0 block`} title={`${p.name}, ${p.role}`}>
      <Art mood={mood} tier={tierOf(elo)} />
    </span>
  );
}
