/**
 * Story portraits: flat vector medallions, 4 moods (neutral, happy, surprised, worried/angry),
 * drawn from the character notes of the vault (colours included). Nyx reuses the puzzle art.
 */
import { useId, type ReactNode } from "react";
import { NyxPortrait } from "../puzzles/Nyx";
import type { Mood, SpeakerId, VillagerLook } from "./chapter1";

const INK = "#0E0E10";

/** Two eyes at (x±dx, y) drawn for a mood. `iris` colours the neutral dots. */
export function Eyes({ x = 100, y, dx = 17, mood, iris = INK, r = 4.2, angryBrow }: { x?: number; y: number; dx?: number; mood: Mood; iris?: string; r?: number; angryBrow?: string }) {
  const L = x - dx;
  const R = x + dx;
  if (mood === "happy")
    return (
      <g fill="none" stroke={iris} strokeWidth={3.2} strokeLinecap="round">
        <path d={`M${L - 6} ${y + 2} Q${L} ${y - 6} ${L + 6} ${y + 2}`} />
        <path d={`M${R - 6} ${y + 2} Q${R} ${y - 6} ${R + 6} ${y + 2}`} />
      </g>
    );
  if (mood === "surprised")
    return (
      <g>
        <circle cx={L} cy={y} r={r * 1.7} fill="#F7F3EC" stroke={INK} strokeWidth={1.5} />
        <circle cx={R} cy={y} r={r * 1.7} fill="#F7F3EC" stroke={INK} strokeWidth={1.5} />
        <circle cx={L} cy={y} r={r * 0.8} fill={iris} />
        <circle cx={R} cy={y} r={r * 0.8} fill={iris} />
      </g>
    );
  return (
    <g>
      <circle cx={L} cy={y} r={r} fill={iris} />
      <circle cx={R} cy={y} r={r} fill={iris} />
      {mood === "worried" && (
        <g stroke={angryBrow ?? INK} strokeWidth={3.4} strokeLinecap="round">
          <path d={`M${L - 9} ${y - 10} L${L + 6} ${y - 6}`} />
          <path d={`M${R + 9} ${y - 10} L${R - 6} ${y - 6}`} />
        </g>
      )}
    </g>
  );
}

export function Mouth({ x = 100, y, mood, color = INK, w = 12 }: { x?: number; y: number; mood: Mood; color?: string; w?: number }) {
  if (mood === "surprised") return <ellipse cx={x} cy={y + 2} rx={w * 0.42} ry={w * 0.55} fill={color} />;
  if (mood === "happy") return <path d={`M${x - w} ${y - 2} Q${x} ${y + w * 1.1} ${x + w} ${y - 2} Z`} fill={color} />;
  if (mood === "worried") return <path d={`M${x - w * 0.8} ${y + 4} Q${x} ${y - 4} ${x + w * 0.8} ${y + 4}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />;
  return <path d={`M${x - w * 0.7} ${y} Q${x} ${y + 5} ${x + w * 0.7} ${y}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />;
}

export function Medallion({ bg, ring = "#3A3A40", children, glow }: { bg: string; ring?: string; children: ReactNode; glow?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
      <defs>
        <clipPath id={`m${id}`}>
          <circle cx="100" cy="100" r="98" />
        </clipPath>
        {glow && (
          <radialGradient id={`g${id}`}>
            <stop offset="0" stopColor={glow} stopOpacity="0.55" />
            <stop offset="1" stopColor={glow} stopOpacity="0" />
          </radialGradient>
        )}
      </defs>
      <g clipPath={`url(#m${id})`}>
        <rect width="200" height="200" fill={bg} />
        {glow && <circle cx="100" cy="80" r="90" fill={`url(#g${id})`} />}
        {children}
      </g>
      <circle cx="100" cy="100" r="97" fill="none" stroke={ring} strokeWidth="3" />
    </svg>
  );
}

function Aurele({ mood }: { mood: Mood }) {
  return (
    <Medallion bg="#2A1A14" glow="#7A4A2A">
      <path d="M30 200 Q36 150 100 146 Q164 150 170 200 Z" fill="#F2EDE3" />
      <path d="M62 200 L66 160 Q100 172 134 160 L138 200 Z" fill="#7A1F2B" />
      <path d="M100 160 v16" stroke="#C8CCD2" strokeWidth="2" />
      <path d="M95 178 h10 M100 176 v14" stroke="#C8CCD2" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="94" r="46" fill="#E8C4A8" />
      <path d="M56 88 Q48 70 64 64 Q60 80 66 92 Z M144 88 Q152 70 136 64 Q140 80 134 92 Z" fill="#EDEDED" />
      <circle cx="54" cy="98" r="7" fill="#E0B898" />
      <circle cx="146" cy="98" r="7" fill="#E0B898" />
      <g fill="#EDEDED">
        <path d="M100 112 Q84 104 70 112 Q62 118 58 110 Q62 126 80 122 Q94 120 100 116 Q106 120 120 122 Q138 126 142 110 Q138 118 130 112 Q116 104 100 112 Z" />
      </g>
      <Eyes y={90} mood={mood} r={3.4} />
      <g fill="#F2EDE3" fillOpacity="0.12" stroke="#2A2A2A" strokeWidth="3">
        <circle cx="83" cy="90" r="11" />
        <circle cx="117" cy="90" r="11" />
        <path d="M94 89 h12" fill="none" />
      </g>
      {mood === "worried" && <path d="M74 74 L90 70 M126 74 L110 70" stroke="#C9C4BC" strokeWidth="3" strokeLinecap="round" />}
      {mood !== "worried" && <path d="M73 74 Q82 70 90 73 M110 73 Q118 70 127 74" stroke="#EDEDED" strokeWidth="3" fill="none" strokeLinecap="round" />}
      <Mouth y={128} mood={mood} w={9} color="#6B2A2A" />
    </Medallion>
  );
}

function Grimault({ mood }: { mood: Mood }) {
  const lantern = mood === "worried" ? "#E0503A" : mood === "happy" ? "#FFD27A" : "#E8A040";
  return (
    <Medallion bg="#1C1712" glow={lantern}>
      <g opacity="0.92">
        <path d="M20 200 Q26 140 100 136 Q174 140 180 200 Z" fill="#9AA6AE" />
        <path d="M56 200 L60 150 Q100 162 140 150 L144 200 Z" fill="#5A3A22" />
        <circle cx="100" cy="88" r="44" fill="#B9C4CC" />
        <path
          d={mood === "surprised" ? "M58 104 Q54 150 78 166 Q100 178 122 166 Q146 150 142 104 Q120 122 100 122 Q80 122 58 104 Z" : "M60 100 Q52 152 80 170 Q100 182 120 170 Q148 152 140 100 Q122 116 100 116 Q78 116 60 100 Z"}
          fill="#8A9096"
        />
        <path
          d={mood === "worried" ? "M66 70 L92 80 M134 70 L108 80" : mood === "surprised" ? "M68 64 Q80 56 92 64 M108 64 Q120 56 132 64" : "M66 74 Q80 66 94 76 M106 76 Q120 66 134 74"}
          stroke="#6E767C"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <Eyes y={86} dx={16} mood={mood} r={3.6} iris="#2A2E33" />
        {mood === "happy" && <path d="M88 124 Q100 132 112 124" stroke="#4A4F55" strokeWidth="3" fill="none" strokeLinecap="round" />}
        {mood === "surprised" && <ellipse cx="100" cy="128" rx="6" ry="8" fill="#2A2E33" />}
      </g>
      <g transform="translate(22 132)">
        <rect x="6" y="0" width="28" height="6" rx="2" fill="#3A2A1C" />
        <rect x="8" y="6" width="24" height="30" rx="4" fill={lantern} opacity="0.9" />
        <path d="M8 14 h24 M8 26 h24 M20 6 v30" stroke="#3A2A1C" strokeWidth="2" />
        <rect x="6" y="36" width="28" height="6" rx="2" fill="#3A2A1C" />
      </g>
    </Medallion>
  );
}

function Seraphine({ mood }: { mood: Mood }) {
  const hatTilt = mood === "happy" ? -10 : mood === "surprised" ? -4 : 0;
  const hatLift = mood === "surprised" ? -12 : 0;
  return (
    <Medallion bg="#142012" glow="#3A5A2A">
      <path d="M40 120 Q30 170 44 200 L156 200 Q170 170 160 120 Z" fill="#7A2E1C" />
      <path d="M36 200 Q40 152 100 148 Q160 152 164 200 Z" fill="#24402A" />
      <path d="M120 170 q16 -6 22 6" stroke="#C8CCD2" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="98" rx="40" ry="46" fill="#E6E1E8" />
      <path d="M60 96 Q60 56 100 56 Q140 56 140 96 Q130 72 100 70 Q72 72 60 96 Z" fill="#7A2E1C" />
      <g transform={`rotate(${hatTilt} 100 60) translate(0 ${hatLift})`}>
        <path d="M30 66 Q100 44 170 66 L160 72 Q150 70 146 76 L138 70 Q100 62 62 70 Q50 70 30 66 Z" fill="#B89A5A" />
        <path d="M66 64 Q70 30 100 30 Q130 30 134 64 Z" fill="#B89A5A" />
        <path d="M68 58 Q100 50 132 58" stroke="#8A6E3A" strokeWidth="4" fill="none" />
      </g>
      <Eyes y={96} dx={15} mood={mood} iris="#D7263D" r={4} angryBrow="#4A1A10" />
      {mood !== "worried" && <path d="M76 82 L92 86 M124 82 L108 86" stroke="#4A1A10" strokeWidth="3" strokeLinecap="round" />}
      {mood === "surprised" ? (
        <ellipse cx="100" cy="124" rx="7" ry="9" fill="#4A1A22" />
      ) : (
        <g>
          <path d={mood === "worried" ? "M82 122 H118" : "M80 118 Q100 136 120 118 Z"} fill="#4A1A22" stroke="#4A1A22" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 119 l3 7 l3 -7 Z M104 119 l3 7 l3 -7 Z" fill="#F7F3EC" />
        </g>
      )}
    </Medallion>
  );
}

function Odilon({ mood }: { mood: Mood }) {
  return (
    <Medallion bg="#121A2A" glow="#3A4E7A">
      <path d="M20 200 Q24 146 100 140 Q176 146 180 200 Z" fill="#1A1E2A" />
      <path d="M56 148 L150 200 L128 200 L44 160 Z" fill="#3A4E7A" />
      <path d="M60 154 L140 200 L132 200 L56 160 Z" fill="#C9C4BC" />
      <path d="M50 158 L124 200 L112 200 L46 164 Z" fill="#8A3A3A" opacity="0.9" />
      <circle cx="100" cy="94" r="48" fill={mood === "worried" ? "#EAB4A0" : "#E8C4A8"} />
      {mood === "worried" && (
        <g fill="#E07A6A" opacity="0.5">
          <circle cx="70" cy="108" r="9" />
          <circle cx="130" cy="108" r="9" />
        </g>
      )}
      <path d="M50 92 Q46 74 60 70 Q56 84 58 96 Z M150 92 Q154 74 140 70 Q144 84 142 96 Z" fill="#6E5A4A" />
      <Eyes y={88} dx={18} mood={mood} r={3.6} />
      {mood === "neutral" && <path d="M68 74 Q80 68 92 74 M108 74 Q120 68 132 74" stroke="#6E5A4A" strokeWidth="3" fill="none" strokeLinecap="round" />}
      {mood !== "surprised" ? (
        <g>
          <circle cx="118" cy="88" r="11" fill="#F2EDE3" fillOpacity="0.15" stroke="#C8CCD2" strokeWidth="3" />
          <path d="M129 90 Q140 120 128 150" stroke="#C8CCD2" strokeWidth="1.5" fill="none" />
        </g>
      ) : (
        <g>
          <circle cx="128" cy="128" r="10" fill="#F2EDE3" fillOpacity="0.15" stroke="#C8CCD2" strokeWidth="3" />
          <path d="M128 138 Q130 146 126 154" stroke="#C8CCD2" strokeWidth="1.5" fill="none" />
        </g>
      )}
      <path
        d={mood === "worried" ? "M100 112 Q86 104 72 110 Q64 100 68 96 M100 112 Q114 104 128 110 Q136 100 132 96" : "M100 110 Q86 104 72 112 Q64 116 66 106 M100 110 Q114 104 128 112 Q136 116 134 106"}
        stroke="#6E5A4A"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      <Mouth y={124} mood={mood} w={10} color="#7A3A34" />
    </Medallion>
  );
}

function Malachie({ mood }: { mood: Mood }) {
  const eye = mood === "worried" ? 0.55 : 1;
  return (
    <Medallion bg="#1A1722" glow={mood === "happy" ? "#F2C88A" : "#8A84A0"}>
      <path d="M100 26 Q160 30 170 110 Q176 170 190 200 L10 200 Q24 170 30 110 Q40 30 100 26 Z" fill="#2E2A36" />
      <path d="M100 52 Q140 56 144 110 Q144 150 100 158 Q56 150 56 110 Q60 56 100 52 Z" fill="#100E16" />
      <ellipse cx="100" cy="112" rx="32" ry="40" fill="#C9CED6" opacity="0.18" />
      <g fill="#F2EDE3" opacity={eye}>
        {mood === "happy" ? (
          <g stroke="#F2EDE3" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M76 104 Q84 96 92 104" />
            <path d="M108 104 Q116 96 124 104" />
          </g>
        ) : mood === "surprised" ? (
          <g>
            <circle cx="84" cy="102" r="7" />
            <circle cx="116" cy="102" r="7" />
          </g>
        ) : (
          <g>
            <path d="M74 102 Q84 96 94 102 Q84 106 74 102 Z" />
            <path d="M106 102 Q116 96 126 102 Q116 106 106 102 Z" />
          </g>
        )}
      </g>
      <path d="M92 134 h16" stroke="#C9CED6" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      <g fill="#C8CCD2">
        {[54, 66, 80, 94, 106, 120, 134, 146].map((x, i) => (
          <circle key={x} cx={x} cy={166 + Math.sin((i / 7) * Math.PI) * 14} r="4.5" />
        ))}
        <rect x="94" y="184" width="12" height="12" rx="1" />
        <path d="M93 184 v-4 h3 v3 h3 v-3 h2 v3 h3 v-3 h3 v4 Z" />
      </g>
    </Medallion>
  );
}

function Lucien({ mood }: { mood: Mood }) {
  return (
    <Medallion bg="#2A0E12" glow="#6B1621">
      <path d="M16 200 Q22 150 100 144 Q178 150 184 200 Z" fill="#0E0E10" />
      <path d="M44 200 L52 128 L78 160 Z M156 200 L148 128 L122 160 Z" fill="#D7263D" />
      <path d="M52 128 L78 160 L64 200 L40 200 Z M148 128 L122 160 L136 200 L160 200 Z" fill="#0E0E10" opacity="0.85" />
      <ellipse cx="100" cy="96" rx="38" ry="46" fill="#EAE6EC" />
      <path d="M60 96 Q56 46 100 44 Q146 46 140 96 Q138 70 118 62 Q96 70 72 66 Q62 76 60 96 Z" fill="#111113" />
      {mood === "happy" ? (
        <g fill="none" stroke="#D7263D" strokeWidth="3.2" strokeLinecap="round">
          <path d="M76 96 Q84 90 92 96" />
          <path d="M108 96 Q116 90 124 96" />
        </g>
      ) : (
        <g fill="#D7263D">
          <path d={mood === "surprised" ? "M74 94 Q84 84 94 94 Q84 102 74 94 Z" : "M74 96 Q84 90 94 96 Q84 100 74 96 Z"} />
          <path d={mood === "surprised" ? "M106 94 Q116 84 126 94 Q116 102 106 94 Z" : "M106 96 Q116 90 126 96 Q116 100 106 96 Z"} />
        </g>
      )}
      <path
        d={mood === "worried" ? "M72 82 L94 88 M128 82 L106 88" : mood === "happy" ? "M72 84 L92 84 M108 80 L128 74" : "M72 84 L92 86 M108 86 L128 84"}
        stroke="#111113"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {mood === "surprised" ? (
        <ellipse cx="100" cy="122" rx="5" ry="6" fill="#4A1A22" />
      ) : mood === "worried" ? (
        <g>
          <path d="M86 122 H114" stroke="#4A1A22" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 122 l2.5 6 l2.5 -6 Z M105 122 l2.5 6 l2.5 -6 Z" fill="#F7F3EC" />
        </g>
      ) : (
        <g>
          <path d={mood === "happy" ? "M86 118 Q104 128 116 114" : "M88 120 Q104 124 114 116"} stroke="#4A1A22" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M108 120 l2.5 6 l2.5 -6.5 Z" fill="#F7F3EC" />
        </g>
      )}
    </Medallion>
  );
}

function Comtesse({ mood }: { mood: Mood }) {
  const stone = mood === "worried" ? "#FF4A5E" : "#D7263D";
  return (
    <Medallion bg="#2A0E12" glow="#7A1F2B">
      <path d="M14 200 Q22 150 100 146 Q178 150 186 200 Z" fill="#7A1F2B" />
      <path d="M38 150 L60 108 L80 150 L100 120 L120 150 L140 108 L162 150 L150 166 L50 166 Z" fill="#5A1622" stroke="#D7263D" strokeWidth="2" />
      <ellipse cx="100" cy="98" rx="34" ry="44" fill="#ECE8EE" />
      <path d="M66 96 Q64 58 100 56 Q136 58 134 96 Q128 70 100 68 Q72 70 66 96 Z" fill="#111113" />
      <ellipse cx="100" cy="38" rx="24" ry="20" fill="#111113" />
      <path d="M74 58 L84 48 L92 56 L100 42 L108 56 L116 48 L126 58 Z" fill="#C8CCD2" />
      <circle cx="100" cy="52" r="4.5" fill={stone} />
      {mood === "neutral" || mood === "happy" ? (
        <path d="M78 96 Q86 100 94 96 M106 96 Q114 100 122 96" stroke="#111113" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <g fill="#D7263D">
          <path d={mood === "worried" ? "M78 98 Q86 92 94 96 Q86 100 78 98 Z" : "M78 96 Q86 86 94 96 Q86 102 78 96 Z"} />
          <path d={mood === "worried" ? "M122 98 Q114 92 106 96 Q114 100 122 98 Z" : "M106 96 Q114 86 122 96 Q114 102 106 96 Z"} />
        </g>
      )}
      {mood === "worried" && <path d="M76 86 L94 90 M124 86 L106 90" stroke="#111113" strokeWidth="3" strokeLinecap="round" />}
      {mood === "surprised" ? (
        <ellipse cx="100" cy="122" rx="5" ry="6" fill="#B01E32" />
      ) : (
        <path d="M90 120 Q100 125 110 120 Q100 128 90 120 Z" fill="#D7263D" />
      )}
      {mood === "worried" && <path d="M94 124 l2 5 l2 -5 Z M102 124 l2 5 l2 -5 Z" fill="#F7F3EC" />}
      {mood === "happy" && (
        <g>
          <path d="M60 150 L100 112 L140 150 Q100 140 60 150 Z" fill="#111113" />
          <path d="M100 112 L72 146 M100 112 L88 144 M100 112 L112 144 M100 112 L128 146" stroke="#3A3A40" strokeWidth="1.5" />
        </g>
      )}
    </Medallion>
  );
}

function Villager({ mood, look = "tonnelier" }: { mood: Mood; look?: VillagerLook }) {
  const ghost = look === "oncle";
  const skin = ghost ? "#C9D6E0" : "#E2B894";
  const bg = { tonnelier: "#1C1712", villageoise: "#121A2A", masque: "#120A0C", oncle: "#1A1E26", vigneron: "#1E0E12", fossoyeur: "#1A1722" }[look];
  const coat = { tonnelier: "#4A2E1A", villageoise: "#3A4E7A", masque: "#1A1A1E", oncle: "#8A9AA8", vigneron: "#3A1A22", fossoyeur: "#2E2A36" }[look];
  return (
    <Medallion bg={bg} glow={ghost ? "#9FC4E0" : undefined}>
      <g opacity={ghost ? 0.88 : 1}>
        <path d="M26 200 Q30 150 100 144 Q170 150 174 200 Z" fill={coat} />
        <circle cx="100" cy="96" r="42" fill={skin} />
        {look === "tonnelier" && (
          <g>
            <path d="M58 84 Q60 48 100 48 Q140 48 142 84 Q120 70 100 70 Q80 70 58 84 Z" fill="#5A3A22" />
            <path d="M64 108 Q66 144 100 146 Q134 144 136 108 Q118 120 100 120 Q82 120 64 108 Z" fill="#6E4A2E" />
          </g>
        )}
        {look === "villageoise" && (
          <path d="M54 108 Q50 50 100 46 Q150 50 146 108 Q142 72 100 68 Q58 72 54 108 Z M54 108 L44 150 L66 128 Z" fill="#C9C4BC" />
        )}
        {look === "masque" && (
          <g>
            <path d="M58 82 Q60 50 100 50 Q140 50 142 82 Q120 66 100 66 Q80 66 58 82 Z" fill="#111113" />
            <path d="M60 88 Q80 76 100 86 Q120 76 140 88 Q134 104 118 102 Q106 100 100 94 Q94 100 82 102 Q66 104 60 88 Z" fill="#111113" />
            <path d="M140 88 Q156 92 162 110 M140 90 Q150 100 150 118" stroke="#D7263D" strokeWidth="3" fill="none" />
          </g>
        )}
        {look === "oncle" && (
          <g>
            <path d="M60 106 Q62 150 100 156 Q138 150 140 106 Q120 118 100 118 Q80 118 60 106 Z" fill="#EDEDED" />
            <path d="M60 80 Q66 58 82 62 M140 80 Q134 58 118 62" stroke="#EDEDED" strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
        )}
        {(look === "vigneron" || look === "fossoyeur") && <path d="M50 78 Q100 40 150 78 Q100 64 50 78 Z" fill="#2A1A14" />}
        {look === "masque" ? (
          <g fill="#F2EDE3">
            <circle cx="82" cy="91" r="3.4" />
            <circle cx="118" cy="91" r="3.4" />
          </g>
        ) : (
          <Eyes y={92} dx={16} mood={mood} r={3.6} iris={ghost ? "#3A4A5A" : INK} />
        )}
        {look !== "tonnelier" && look !== "oncle" && <Mouth y={120} mood={mood} w={9} color="#6B2A2A" />}
        {(look === "tonnelier" || look === "oncle") && mood === "happy" && <path d="M90 122 Q100 128 110 122" stroke="#3A2A1C" strokeWidth="3" fill="none" strokeLinecap="round" />}
      </g>
    </Medallion>
  );
}

const NYX_MOOD: Record<Mood, "neutral" | "happy" | "surprised" | "worried"> = { neutral: "neutral", happy: "happy", surprised: "surprised", worried: "worried" };

/** A speaker's portrait in a round medallion, sized by the wrapper */
export function Portrait({ who, mood = "neutral", look, className = "w-16 h-16" }: { who: SpeakerId; mood?: Mood; look?: VillagerLook; className?: string }) {
  if (who === "nyx") return <NyxPortrait mood={NYX_MOOD[mood]} size={className} />;
  const art: Record<Exclude<SpeakerId, "nyx">, ReactNode> = {
    aurele: <Aurele mood={mood} />,
    grimault: <Grimault mood={mood} />,
    seraphine: <Seraphine mood={mood} />,
    odilon: <Odilon mood={mood} />,
    malachie: <Malachie mood={mood} />,
    lucien: <Lucien mood={mood} />,
    comtesse: <Comtesse mood={mood} />,
    villager: <Villager mood={mood} look={look} />,
  };
  return <span className={`${className} shrink-0 block`}>{art[who]}</span>;
}
