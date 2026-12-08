/**
 * Maître Aurèle, the teacher of every lesson (story note: Projets Dev/GambitLab/03 - Histoire/
 * Personnages/Maître Aurèle). Flat vector portrait in a round medallion, like Nyx, with the four
 * moods of the character sheet. Lines follow "Répliques des cours": short, warm, wine metaphors.
 */
export type AureleMood = "neutral" | "happy" | "surprised" | "worried";

const SKIN = "#E8C4A8";
const HAIR = "#EDEDED";
const FRAME = "#2A2A2A";
const SHIRT = "#F2EDE3";
const APRON = "#7A1F2B";
const CHROME = "#C8CCD2";
const CELLAR = "#2A1A14";

/** Eyes, brows and mouth for each mood; the rest of the face is shared. */
const FACE: Record<AureleMood, string> = {
  neutral:
    `<circle cx="84" cy="99" r="3.4" fill="${FRAME}"/><circle cx="116" cy="99" r="3.4" fill="${FRAME}"/>` +
    `<path d="M73 83 Q84 78 95 83 M105 83 Q116 78 127 83" stroke="${HAIR}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M92 131 Q100 136 108 131" stroke="#8A4A3A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  happy:
    `<path d="M78 101 Q84 94 90 101 M110 101 Q116 94 122 101" stroke="${FRAME}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    `<path d="M72 79 Q84 72 96 79 M104 79 Q116 72 128 79" stroke="${HAIR}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M89 128 Q100 142 111 128 Z" fill="#6E2430"/><path d="M92 129 Q100 133 108 129" stroke="#F7F3EC" stroke-width="2" fill="none"/>`,
  surprised:
    `<circle cx="84" cy="99" r="5.2" fill="${FRAME}"/><circle cx="116" cy="99" r="5.2" fill="${FRAME}"/>` +
    `<circle cx="85.6" cy="97.4" r="1.4" fill="#FFF"/><circle cx="117.6" cy="97.4" r="1.4" fill="#FFF"/>` +
    `<path d="M73 75 Q84 68 95 75 M105 75 Q116 68 127 75" stroke="${HAIR}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="100" cy="133" rx="4.5" ry="5.5" fill="#6E2430"/>`,
  worried:
    `<circle cx="84" cy="100" r="3.2" fill="${FRAME}"/><circle cx="116" cy="100" r="3.2" fill="${FRAME}"/>` +
    `<path d="M74 87 L94 80 M126 87 L106 80" stroke="${HAIR}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M92 135 Q100 129 108 135" stroke="#8A4A3A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
};

function portrait(mood: AureleMood): string {
  const id = `aurele-${mood}`;
  return (
    `<svg width="100%" height="100%" viewBox="0 0 200 200" aria-hidden="true">` +
    `<defs><clipPath id="${id}"><circle cx="100" cy="100" r="98"/></clipPath></defs>` +
    `<g clip-path="url(#${id})">` +
    // Cellar: dark brown with a vaulted arch and two barrels' worth of shadow
    `<rect width="200" height="200" fill="${CELLAR}"/>` +
    `<path d="M14 200 V96 Q100 4 186 96 V200 Z" fill="#33211A"/>` +
    `<path d="M30 200 V100 Q100 22 170 100 V200" fill="none" stroke="#3E2A20" stroke-width="3"/>` +
    // Shoulders: ivory shirt, burgundy apron tied high, corkscrew pendant
    `<path d="M26 200 Q30 152 100 146 Q170 152 174 200 Z" fill="${SHIRT}"/>` +
    `<path d="M86 148 L100 166 L114 148 Z" fill="#DDD6C8"/>` +
    `<path d="M64 200 L68 166 Q100 176 132 166 L136 200 Z" fill="${APRON}"/>` +
    `<path d="M68 166 L78 148 M132 166 L122 148" stroke="${APRON}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M100 156 L100 172" stroke="${CHROME}" stroke-width="1.6"/>` +
    `<rect x="91" y="171" width="18" height="4" rx="2" fill="${CHROME}"/>` +
    `<path d="M100 175 l-3 3 l6 3 l-6 3 l6 3 l-3 3" stroke="${CHROME}" stroke-width="2" fill="none" stroke-linejoin="round"/>` +
    // Neck, ears, head
    `<rect x="88" y="134" width="24" height="16" rx="6" fill="#D9AE92"/>` +
    `<circle cx="58" cy="104" r="10" fill="${SKIN}"/><circle cx="142" cy="104" r="10" fill="${SKIN}"/>` +
    `<ellipse cx="100" cy="98" rx="42" ry="46" fill="${SKIN}"/>` +
    `<path d="M74 66 Q100 54 126 66" stroke="#F3D6C0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>` +
    // White tufts over the ears (bald on top)
    `<g fill="${HAIR}"><circle cx="58" cy="86" r="9"/><circle cx="52" cy="96" r="8"/><circle cx="62" cy="76" r="7"/><circle cx="54" cy="108" r="6"/>` +
    `<circle cx="142" cy="86" r="9"/><circle cx="148" cy="96" r="8"/><circle cx="138" cy="76" r="7"/><circle cx="146" cy="108" r="6"/></g>` +
    // Rosy cheeks
    `<circle cx="74" cy="116" r="7" fill="#E39A8C" opacity=".45"/><circle cx="126" cy="116" r="7" fill="#E39A8C" opacity=".45"/>` +
    FACE[mood] +
    // Small round glasses, slightly tinted
    `<circle cx="84" cy="99" r="11.5" fill="#B9C6CF" fill-opacity=".22" stroke="${FRAME}" stroke-width="3"/>` +
    `<circle cx="116" cy="99" r="11.5" fill="#B9C6CF" fill-opacity=".22" stroke="${FRAME}" stroke-width="3"/>` +
    `<path d="M95.5 98 Q100 95 104.5 98 M72.5 97 L62 94 M127.5 97 L138 94" stroke="${FRAME}" stroke-width="2.6" fill="none"/>` +
    // Nose and the big white handlebar moustache
    `<ellipse cx="100" cy="112" rx="6.5" ry="7.5" fill="#DDA98E"/>` +
    `<path d="M100 117 Q90 112 80 118 Q70 124 62 113 Q64 128 80 128 Q93 128 100 122 Q107 128 120 128 Q136 128 138 113 Q130 124 120 118 Q110 112 100 117 Z" fill="${HAIR}"/>` +
    `</g>` +
    `<circle cx="100" cy="100" r="97" fill="none" stroke="#F2EDE3" stroke-opacity=".18" stroke-width="2"/>` +
    `</svg>`
  );
}

export const AURELE_ART: Record<AureleMood, string> = {
  neutral: portrait("neutral"),
  happy: portrait("happy"),
  surprised: portrait("surprised"),
  worried: portrait("worried"),
};

export interface AureleLine {
  mood: AureleMood;
  text: string;
}

/** Generic lines, used when a lesson step has none of its own. */
export const AURELE_LINES = {
  welcome: [
    { mood: "happy", text: "Bienvenue au domaine. Ici, chaque leçon est une bouteille : on l'ouvre, on la goûte, on la garde en mémoire." },
    { mood: "neutral", text: "Installe-toi. Le domaine est vieux, mais les échecs le sont encore plus." },
    { mood: "happy", text: "Choisis une étagère de la cave. Je reste à côté de toi." },
  ],
  good: [
    { mood: "happy", text: "Exactement." },
    { mood: "happy", text: "Voilà un coup qui a du corps." },
    { mood: "happy", text: "Parfait, tu as vu juste." },
    { mood: "happy", text: "Oui ! Celui-là, garde-le en mémoire." },
    { mood: "happy", text: "Bravo. Simple et efficace, comme un bon vin de table." },
  ],
  goOn: [
    { mood: "happy", text: "Bien. Et ensuite ?" },
    { mood: "neutral", text: "C'est ça. Continue, je regarde." },
  ],
  wrong: [
    { mood: "worried", text: "Pas tout à fait. Regarde encore la position." },
    { mood: "worried", text: "Hm. Pas si vite. Que se passe-t-il après ton coup ?" },
    { mood: "neutral", text: "Ce n'est pas celui-là. Laisse respirer la position." },
  ],
  wrongMate: [
    { mood: "surprised", text: "Presque ! Il existe un mat ici. Quelles cases reste-t-il au roi ?" },
    { mood: "neutral", text: "Il y a mieux qu'un échec : un mat. Cherche encore." },
  ],
  hint2: [
    { mood: "neutral", text: "Je t'aide : suis la flèche, puis regarde pourquoi ça marche." },
    { mood: "happy", text: "On cherche ensemble. Joue le coup de la flèche, et retiens la forme." },
  ],
  collect: [
    { mood: "happy", text: "Une de plus !" },
    { mood: "happy", text: "Bien ramassée." },
    { mood: "neutral", text: "Continue, il en reste." },
  ],
  quizGood: [
    { mood: "happy", text: "Exactement." },
    { mood: "happy", text: "Bien répondu." },
  ],
  quizWrong: [
    { mood: "worried", text: "Pas tout à fait. Lis bien ce qui suit." },
    { mood: "worried", text: "Non. Regarde la bonne réponse, en vert, et pourquoi." },
  ],
  end: [
    { mood: "happy", text: "Leçon terminée. Garde-la en tête, elle vieillira bien." },
    { mood: "happy", text: "Très bien. Une leçon de plus dans la cave." },
    { mood: "happy", text: "On referme la bouteille. On en rouvre une autre quand tu veux." },
  ],
  perfect: [
    { mood: "surprised", text: "Sans une seule erreur ! Grand cru." },
    { mood: "happy", text: "Parfait du début à la fin. Je n'ai rien eu à dire." },
    { mood: "happy", text: "Pas une goutte renversée. Bravo." },
  ],
} satisfies Record<string, AureleLine[]>;

export type AureleMoment = keyof typeof AURELE_LINES;

/** A random line for a moment, never the same as `avoid` (two in a row look robotic). */
export function aureleLine(moment: AureleMoment, avoid?: string): AureleLine {
  const pool = AURELE_LINES[moment] as AureleLine[];
  const choices = pool.length > 1 && avoid ? pool.filter((l) => l.text !== avoid) : pool;
  return choices[Math.floor(Math.random() * choices.length)]!;
}
