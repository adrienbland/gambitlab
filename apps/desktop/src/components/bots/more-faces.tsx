import { Bust, DARK_STEEL, Face, GOLD, INK, IVORY, STEEL, Two, type Extra, type Head, type Item } from "./face-kit";

/** The second wave of faces, hats and accessories. Same rules as the first: see BotFace. */

export const MORE_HEADS: Record<string, Head> = {
  /* ------------------------------------------------------------------ The kingdom */
  samurai: {
    label: "Samouraï", group: "Le royaume", top: 46, eyes: { y: 100, brow: INK }, mouth: null,
    art: (a) => (
      <>
        <Bust fill="#22242C" />
        <path d="M40 206 L52 160 H148 L160 206 Z" fill={a} />
        <path d="M48 176 H152 M44 190 H156" stroke={INK} strokeOpacity=".35" strokeWidth="4" />
        <Two><path d="M58 84 L34 120 L44 142 L64 128 Z" fill="#2E313C" /><path d="M40 126 L60 114" stroke={a} strokeWidth="4" /></Two>
        <Face />
        <path d="M58 112 Q100 104 142 112 Q140 148 100 152 Q60 148 58 112 Z" fill="#2E313C" />
        <path d="M80 130 Q100 120 120 130" stroke={a} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M52 88 Q52 46 100 46 Q148 46 148 88 Q100 72 52 88 Z" fill="#2E313C" />
        <path d="M50 88 Q100 70 150 88 L152 96 Q100 80 48 96 Z" fill={a} />
        <path d="M100 74 Q64 64 58 16 Q78 48 100 52 Q122 48 142 16 Q136 64 100 74 Z" fill={GOLD} />
      </>
    ),
  },
  cowboy: {
    label: "Cow-boy", group: "Le royaume", top: 40, eyes: { y: 102 }, mouth: { y: 128, w: 9 },
    art: (a) => (
      <>
        <Bust fill="#6A4A30" />
        <Face fill="#DDAE86" y={102} />
        <path d="M66 118 Q100 104 134 118 Q136 146 100 148 Q64 146 66 118 Z" fill="#5A3A22" opacity=".3" />
        <path d="M52 154 Q100 142 148 154 L100 196 Z" fill={a} />
        <g fill={IVORY} opacity=".8"><circle cx="82" cy="162" r="3" /><circle cx="100" cy="170" r="3" /><circle cx="118" cy="162" r="3" /></g>
        <path d="M18 66 Q34 92 100 88 Q166 92 182 66 Q150 78 100 76 Q50 78 18 66 Z" fill="#7A4E2A" />
        <path d="M58 78 Q56 36 78 30 Q90 28 100 38 Q110 28 122 30 Q144 36 142 78 Q100 86 58 78 Z" fill="#8E5E34" />
        <path d="M57 66 Q100 76 143 66 L143 78 Q100 88 57 78 Z" fill={a} />
      </>
    ),
  },
  detective: {
    label: "Détective", group: "Le royaume", top: 44, eyes: { y: 104 }, mouth: { y: 128, w: 7 },
    art: (a) => (
      <>
        <Bust fill="#8A7250" />
        <path d="M40 206 L70 150 L100 184 L130 150 L160 206 Z" fill="#A58A62" />
        <path d="M88 160 L100 172 L112 160 L106 206 H94 Z" fill={a} />
        <Face y={104} />
        <Two><path d="M60 88 Q50 104 58 118 L66 108 Z" fill="#4A3222" /></Two>
        <path d="M34 84 Q100 62 166 84 Q152 96 100 90 Q48 96 34 84 Z" fill="#6E5A3E" />
        <path d="M60 80 Q60 40 100 42 Q140 40 140 80 Q100 88 60 80 Z" fill="#8A7250" />
        <path d="M80 44 V82 M120 44 V82 M60 62 H140" stroke="#6E5A3E" strokeWidth="3" opacity=".7" />
        <path d="M60 70 Q100 80 140 70 V80 Q100 90 60 80 Z" fill={a} />
      </>
    ),
  },
  musketeer: {
    label: "Mousquetaire", group: "Le royaume", top: 50, eyes: { y: 102 }, mouth: { y: 130, w: 7, color: "#7A2A2A" },
    art: (a) => (
      <>
        <path d="M46 96 Q36 150 58 166 H142 Q164 150 154 96 Z" fill="#3A2418" />
        <Bust fill={a} />
        <path d="M56 158 Q100 190 144 158 L136 178 Q100 200 64 178 Z" fill={IVORY} />
        <Face y={102} r={42} />
        <path d="M100 118 Q84 112 72 122 Q86 126 100 122 Q114 126 128 122 Q116 112 100 118 Z M94 138 h12 l-6 16 Z" fill="#3A2418" />
        <path d="M20 84 Q60 54 100 70 Q146 54 180 76 Q140 94 100 90 Q56 98 20 84 Z" fill="#22222A" />
        <path d="M58 76 Q60 42 100 42 Q140 42 142 74 Q100 88 58 76 Z" fill="#22222A" />
        <path d="M58 70 Q100 82 142 68 V76 Q100 90 58 78 Z" fill={GOLD} />
        <path d="M128 66 Q150 18 186 34 Q170 36 172 46 Q160 44 160 56 Q148 52 134 70 Z" fill={a} />
      </>
    ),
  },
  clown: {
    label: "Clown", group: "Le royaume", top: 54, eyes: { y: 94 }, mouth: { y: 126, w: 16, color: "#B5203A" },
    art: (a) => (
      <>
        <Bust fill={a} />
        <path d="M42 160 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 18 2 L150 178 H50 Z" fill={IVORY} />
        <Two><g fill={a}><circle cx="46" cy="78" r="20" /><circle cx="38" cy="102" r="17" /><circle cx="62" cy="60" r="15" /></g></Two>
        <Face fill="#F8F2EA" />
        <Two><path d="M83 74 L91 94 L83 114 L75 94 Z" fill={a} opacity=".4" /></Two>
        <ellipse cx="100" cy="128" rx="26" ry="14" fill="#F07A7A" opacity=".45" />
        <circle cx="100" cy="110" r="10" fill="#E03A48" />
        <circle cx="97" cy="107" r="3" fill="#FFF" opacity=".7" />
      </>
    ),
  },
  santa: {
    label: "Père Noël", group: "Le royaume", top: 34, eyes: { y: 100 }, mouth: { y: 124, w: 8, color: "#8A2A2A" },
    art: (a) => (
      <>
        <Bust fill={a} />
        <Face y={102} />
        <path d="M56 104 Q46 178 100 184 Q154 178 144 104 Q132 118 100 114 Q68 118 56 104 Z" fill="#F6F4EF" />
        <path d="M100 114 Q82 106 70 120 Q86 128 100 120 Q114 128 130 120 Q118 106 100 114 Z" fill="#FFFFFF" />
        <circle cx="72" cy="110" r="7" fill="#F06F6F" opacity=".45" />
        <circle cx="128" cy="110" r="7" fill="#F06F6F" opacity=".45" />
        <path d="M54 80 Q62 26 112 28 Q152 32 166 78 Q148 60 134 62 L146 80 Q100 62 54 80 Z" fill={a} />
        <path d="M50 78 Q100 58 150 78 V92 Q100 74 50 92 Z" fill="#F6F4EF" />
        <circle cx="166" cy="82" r="11" fill="#F6F4EF" />
      </>
    ),
  },
  /* ------------------------------------------------------------------ The beasts */
  tiger: {
    label: "Tigre", group: "Les bêtes", top: 52, eyes: { y: 94, dx: 19, iris: "#3A5A1E", r: 5, brow: INK }, mouth: { y: 130, w: 9 },
    art: () => (
      <>
        <Bust fill="#D9822E" />
        <path d="M40 182 l22 4 M36 196 l26 2 M160 182 l-22 4 M164 196 l-26 2" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <Two><circle cx="60" cy="60" r="17" fill="#E8943A" /><circle cx="60" cy="60" r="8" fill="#3A1E14" /></Two>
        <circle cx="100" cy="98" r="50" fill="#EE9A40" />
        <path d="M60 116 Q80 96 100 108 Q120 96 140 116 Q134 148 100 148 Q66 148 60 116 Z" fill={IVORY} />
        <path d="M100 50 L94 74 H106 Z M82 52 L80 70 L88 68 Z M118 52 L120 70 L112 68 Z" fill={INK} />
        <Two><path d="M50 92 L68 96 L51 102 Z M54 110 L70 110 L58 120 Z" fill={INK} /></Two>
        <path d="M91 108 h18 l-9 9 Z" fill="#D9606E" />
      </>
    ),
  },
  dog: {
    label: "Chien", group: "Les bêtes", top: 54, eyes: { y: 96, dx: 19, r: 5 }, mouth: { y: 134, w: 10 },
    art: (a) => (
      <>
        <Bust fill="#C99A62" />
        <circle cx="100" cy="98" r="48" fill="#DDB078" />
        <path d="M100 50 Q88 74 90 108 H110 Q112 74 100 50 Z" fill={IVORY} />
        <ellipse cx="100" cy="124" rx="27" ry="21" fill={IVORY} />
        <Two><path d="M70 54 Q34 50 32 98 Q34 124 50 122 Q62 112 64 84 Z" fill="#8A5A30" /></Two>
        <ellipse cx="100" cy="113" rx="10" ry="7.500" fill={INK} />
        <path d="M58 152 Q100 176 142 152 L144 164 Q100 188 56 164 Z" fill={a} />
        <circle cx="100" cy="180" r="8" fill={GOLD} />
      </>
    ),
  },
  penguin: {
    label: "Manchot", group: "Les bêtes", top: 48, eyes: { y: 92, dx: 17 }, mouth: null,
    art: (a) => (
      <>
        <path d="M32 206 Q26 48 100 46 Q174 48 168 206 Z" fill="#23283A" />
        <path d="M56 206 Q46 140 72 128 Q50 108 62 84 Q80 66 100 84 Q120 66 138 84 Q150 108 128 128 Q154 140 144 206 Z" fill="#F4F3EE" />
        <path d="M82 104 Q100 94 118 104 Q112 122 100 124 Q88 122 82 104 Z" fill="#F2A03A" />
        <path d="M84 108 Q100 114 116 108" stroke="#B56A14" strokeWidth="2.500" fill="none" />
        <path d="M54 146 Q100 166 146 146 L148 160 Q100 182 52 160 Z" fill={a} />
        <path d="M122 162 l10 34 l16 -6 l-12 -32 Z" fill={a} />
      </>
    ),
  },
  koala: {
    label: "Koala", group: "Les bêtes", top: 54, eyes: { y: 94, dx: 22 }, mouth: { y: 134, w: 8 },
    art: () => (
      <>
        <Bust fill="#7E8794" />
        <Two><circle cx="46" cy="70" r="27" fill="#8E97A5" /><circle cx="46" cy="72" r="16" fill="#E3C2C8" /></Two>
        <ellipse cx="100" cy="100" rx="50" ry="46" fill="#A2ABB8" />
        <path d="M78 146 Q100 128 122 146 Q100 154 78 146 Z" fill="#D5DAE1" />
        <path d="M86 98 Q100 84 114 98 Q118 124 100 126 Q82 124 86 98 Z" fill="#25262C" />
        <path d="M93 98 Q97 93 102 94" stroke="#FFF" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  monkey: {
    label: "Singe", group: "Les bêtes", top: 50, eyes: { y: 92, dx: 15 }, mouth: { y: 130, w: 15 },
    art: () => (
      <>
        <Bust fill="#5E3C24" />
        <Two><circle cx="48" cy="98" r="17" fill="#6E482C" /><circle cx="49" cy="98" r="10" fill="#E3B68C" /></Two>
        <circle cx="100" cy="96" r="48" fill="#6E482C" />
        <path d="M100 74 Q84 60 70 76 Q62 92 72 106 H128 Q138 92 130 76 Q116 60 100 74 Z" fill="#E3B68C" />
        <ellipse cx="100" cy="124" rx="34" ry="23" fill="#E3B68C" />
        <path d="M94 110 v4 M106 110 v4" stroke="#5E3C24" strokeWidth="4" strokeLinecap="round" />
        <path d="M100 50 Q92 34 104 30 M106 50 Q108 38 116 38" stroke="#6E482C" strokeWidth="6" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  pig: {
    label: "Cochon", group: "Les bêtes", top: 54, eyes: { y: 92, dx: 21 }, mouth: { y: 138, w: 9, color: "#8A3A4E" },
    art: () => (
      <>
        <Bust fill="#E08C9E" />
        <Two><path d="M56 78 L44 40 Q74 42 86 60 Z" fill="#E08C9E" /></Two>
        <circle cx="100" cy="100" r="49" fill="#F2A9B8" />
        <ellipse cx="100" cy="115" rx="22" ry="16" fill="#E08C9E" />
        <ellipse cx="92" cy="115" rx="4" ry="6" fill="#8A3A4E" />
        <ellipse cx="108" cy="115" rx="4" ry="6" fill="#8A3A4E" />
        <Two><circle cx="64" cy="114" r="8" fill="#E8697F" opacity=".35" /></Two>
      </>
    ),
  },
  turtle: {
    label: "Tortue", group: "Les bêtes", top: 58, eyes: { y: 96, dx: 18 }, mouth: { y: 124, w: 13, color: "#2A4A1E" },
    art: (a) => (
      <>
        <path d="M10 206 Q14 92 100 88 Q186 92 190 206 Z" fill={a} />
        <path d="M10 206 Q14 92 100 88 Q186 92 190 206 Z" fill={INK} opacity=".25" />
        <path d="M36 140 L58 116 M26 176 L60 168 M164 140 L142 116 M174 176 L140 168" stroke={INK} strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" />
        <path d="M74 206 L78 140 H122 L126 206 Z" fill="#7FB45A" />
        <ellipse cx="100" cy="102" rx="42" ry="44" fill="#94C86C" />
        <path d="M80 66 q8 -7 14 2 q-6 8 -14 -2 Z M108 72 q8 -6 12 2 q-6 6 -12 -2 Z" fill="#6A9C48" />
        <circle cx="95" cy="112" r="2" fill="#2A4A1E" />
        <circle cx="105" cy="112" r="2" fill="#2A4A1E" />
        <path d="M76 172 H124 M75 188 H125" stroke="#6A9C48" strokeWidth="4" />
      </>
    ),
  },
  elephant: {
    label: "Éléphant", group: "Les bêtes", top: 50, eyes: { y: 92, dx: 21 }, mouth: null,
    art: (a) => (
      <>
        <Bust fill="#6E7A8C" />
        <Two><path d="M62 66 Q14 42 14 94 Q18 138 60 128 Z" fill="#7E8A9C" /><path d="M58 78 Q28 64 28 96 Q32 122 58 116 Z" fill="#C79AA6" /></Two>
        <path d="M56 92 Q56 48 100 48 Q144 48 144 92 Q144 122 122 130 H78 Q56 122 56 92 Z" fill="#8E9AAC" />
        <path d="M84 104 Q100 96 116 104 Q116 140 116 156 Q116 184 138 180 Q136 198 116 196 Q92 192 90 158 Q88 132 84 104 Z" fill="#8E9AAC" stroke="#6E7A8C" strokeWidth="3" />
        <path d="M89 124 H114 M90 138 H114 M91 152 H114" stroke="#6E7A8C" strokeWidth="3" />
        <path d="M76 126 Q70 150 82 158 Q78 142 86 130 Z M124 126 Q136 146 126 158 Q124 142 116 130 Z" fill={IVORY} />
        <path d="M100 50 l9 11 l-9 11 l-9 -11 Z" fill={a} />
      </>
    ),
  },
  crocodile: {
    label: "Crocodile", group: "Les bêtes", top: 54, eyes: { y: 72, dx: 25, iris: "#F2C14E", r: 5, brow: INK }, mouth: null,
    art: () => (
      <>
        <Bust fill="#3F6E3A" />
        <path d="M80 166 H120 M76 184 H124" stroke="#C9D99A" strokeWidth="8" strokeLinecap="round" />
        <Two><circle cx="75" cy="70" r="18" fill="#558A4C" /><circle cx="75" cy="72" r="11" fill="#1E2E1A" /></Two>
        <path d="M58 82 Q100 66 142 82 L154 122 Q150 156 100 158 Q50 156 46 122 Z" fill="#558A4C" />
        <path d="M48 124 Q100 142 152 124" stroke="#2E4E2A" strokeWidth="4" fill="none" />
        <path d="M56 127 l6 13 l7 -10 l7 13 l7 -11 M144 127 l-6 13 l-7 -10 l-7 13 l-7 -11" fill="#FFFFFF" />
        <circle cx="88" cy="104" r="4" fill="#2E4E2A" />
        <circle cx="112" cy="104" r="4" fill="#2E4E2A" />
        <path d="M94 62 l6 -10 l6 10 Z M94 80 l6 -10 l6 10 Z" fill="#3F6E3A" />
      </>
    ),
  },
  bee: {
    label: "Abeille", group: "Les bêtes", top: 54, eyes: { y: 100, dx: 20, r: 6 }, mouth: { y: 126, w: 9 },
    art: (a) => (
      <>
        <Two><path d="M60 150 Q4 128 12 176 Q24 204 72 178 Z" fill="#DCEFFA" opacity=".7" /></Two>
        <path d="M56 206 Q56 152 100 148 Q144 152 144 206 Z" fill="#F2BE3A" />
        <path d="M60 172 H140 M56 192 H144" stroke={INK} strokeWidth="10" />
        <Two><path d="M82 56 Q74 30 58 28" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="56" cy="27" r="7" fill={a} /></Two>
        <circle cx="100" cy="102" r="48" fill="#F7CC4E" />
        <path d="M58 78 Q100 40 142 78 Q120 68 100 68 Q80 68 58 78 Z" fill="#2A2016" />
        <Two><circle cx="66" cy="118" r="8" fill="#EE8A3A" opacity=".5" /></Two>
      </>
    ),
  },
  /* ------------------------------------------------------------------ The creatures */
  demon: {
    label: "Démon", group: "Les créatures", top: 56, eyes: { y: 96, iris: "#FFD35E", r: 5, brow: INK }, mouth: { y: 124, w: 14, color: "#1E0508" },
    art: (a) => (
      <>
        <Two><path d="M44 170 L6 122 L10 176 L0 196 L44 200 Z" fill="#1A1014" /></Two>
        <Bust fill="#24161A" />
        <Two><path d="M66 70 Q30 60 36 14 Q52 42 84 52 Z" fill="#2A1A1E" /><path d="M56 92 L30 82 L52 108 Z" fill={a} /></Two>
        <path d="M54 92 Q54 50 100 50 Q146 50 146 92 Q142 130 100 154 Q58 130 54 92 Z" fill={a} />
        <path d="M100 50 L88 66 L100 78 L112 66 Z" fill="#24161A" />
        <path d="M92 140 L100 160 L108 140 Z" fill="#24161A" />
      </>
    ),
    front: () => <path d="M88 124 l3 8 l4 -7 M105 125 l4 7 l3 -8" fill="#FFFFFF" />,
  },
  unicorn: {
    label: "Licorne", group: "Les créatures", top: 58, eyes: { y: 94, dx: 22, iris: "#5A3A7A" }, mouth: { y: 138, w: 8 },
    art: (a) => (
      <>
        <path d="M60 64 Q24 96 38 150 Q30 176 48 206 H96 Q60 150 84 70 Z" fill={a} />
        <Bust fill="#EFEAF2" />
        <Two><path d="M64 70 L58 36 L86 54 Z" fill="#F6F2F8" /><path d="M67 62 L64 48 L76 55 Z" fill="#F0B6CC" /></Two>
        <path d="M58 86 Q60 52 100 52 Q140 52 142 86 L130 126 Q128 154 100 154 Q72 154 70 126 Z" fill="#F6F2F8" />
        <ellipse cx="100" cy="132" rx="27" ry="20" fill="#F0D6E2" />
        <circle cx="91" cy="124" r="3" fill="#8A5A7A" />
        <circle cx="109" cy="124" r="3" fill="#8A5A7A" />
        <path d="M100 4 L111 58 H89 Z" fill={GOLD} />
        <path d="M95 26 l12 6 M92 40 l17 8" stroke="#A87E1E" strokeWidth="3" />
        <path d="M100 58 Q74 56 62 88 Q84 80 100 62 Q112 78 128 80 Q122 60 100 58 Z" fill={a} />
      </>
    ),
  },
  mummy: {
    label: "Momie", group: "Les créatures", top: 50, eyes: { y: 96, iris: "#FFD35E", r: 5 }, mouth: null,
    art: (a) => (
      <>
        <Bust fill="#CFC2A2" />
        <circle cx="100" cy="98" r="49" fill="#E3D8BC" />
        <path d="M58 86 Q100 78 142 84 L143 106 Q100 114 57 108 Z" fill="#1E1812" />
        <g stroke="#B5A680" strokeWidth="3" fill="none">
          <path d="M66 62 Q104 72 136 64 M60 76 Q100 64 141 76 M55 116 Q100 126 146 114 M62 130 Q96 124 138 132 M76 142 Q104 134 124 142 M36 176 Q100 160 166 180 M30 196 Q100 176 170 198" />
        </g>
        <path d="M140 118 Q168 122 172 150 Q160 138 144 134 Z" fill="#E3D8BC" />
        <path d="M84 164 l16 -8 l16 8 l-16 18 Z" fill={a} />
      </>
    ),
  },
  cyclops: {
    label: "Cyclope", group: "Les créatures", top: 48, eyes: { y: 90, dx: 0, r: 9 }, mouth: { y: 130, w: 14, color: "#3A0F2A" },
    art: (a) => (
      <>
        <Bust fill={a} />
        <Two><path d="M54 96 L28 86 L50 112 Z" fill={a} /></Two>
        <path d="M50 98 Q48 46 100 46 Q152 46 150 98 Q150 150 100 150 Q50 150 50 98 Z" fill={a} />
        <path d="M50 98 Q50 150 100 150 Q150 150 150 98 Q146 136 100 136 Q54 136 50 98 Z" fill={INK} opacity=".16" />
        <circle cx="100" cy="90" r="25" fill="#FBF7EE" />
        <circle cx="100" cy="90" r="15" fill="#5FB3E8" />
        <path d="M100 48 l-6 -18 l12 0 Z" fill={IVORY} />
      </>
    ),
    front: () => <path d="M88 126 l4 -9 l5 8 Z M112 126 l-4 -9 l-5 8 Z" fill="#FFFFFF" />,
  },
  yeti: {
    label: "Yéti", group: "Les créatures", top: 40, eyes: { y: 94, dx: 16 }, mouth: { y: 122, w: 13, color: "#2A3A5A" },
    art: (a) => (
      <>
        <path d="M22 206 L30 172 L22 160 L40 142 L34 120 L46 108 L38 84 L56 74 L56 50 L76 54 L84 34 L100 46 L116 34 L124 54 L144 50 L144 74 L162 84 L154 108 L166 120 L160 142 L178 160 L170 172 L178 206 Z" fill="#E6EFF6" />
        <path d="M66 98 Q62 70 84 74 Q94 74 100 80 Q106 74 116 74 Q138 70 134 98 Q138 138 100 140 Q62 138 66 98 Z" fill={a} />
        <path d="M94 104 h12 l-6 6 Z" fill="#2A3A5A" />
        <path d="M60 168 l8 12 M92 176 l8 12 M128 168 l-8 12" stroke="#B9CBDA" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
    front: () => <path d="M90 121 l3 -8 l4 8 Z M110 121 l-3 -8 l-4 8 Z" fill="#FFFFFF" />,
  },
  zombie: {
    label: "Zombie", group: "Les créatures", top: 52, eyes: { y: 98, iris: "#E03A48", r: 4 }, mouth: { y: 126, w: 11, color: "#2A1A1E" },
    art: (a) => (
      <>
        <Bust fill="#3E4A3A" />
        <path d="M70 154 L82 178 L92 164 L102 186 L112 166 L130 154 Q100 164 70 154 Z" fill={a} />
        <Face fill="#8FAE7E" r={46} />
        <Two><circle cx="83" cy="98" r="12" fill="#5E7A52" /></Two>
        <path d="M54 88 Q52 50 100 50 Q148 50 146 88 L134 72 L126 84 L114 68 L102 80 L92 66 L82 82 L70 70 Z" fill="#2A2A22" />
        <path d="M118 56 Q138 62 142 80 Q126 78 118 56 Z" fill="#E58A9A" />
        <path d="M62 118 L84 124 M66 112 v12 M74 115 v12" stroke="#3E5236" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  phoenix: {
    label: "Phénix", group: "Les créatures", top: 58, eyes: { y: 94, dx: 18, iris: "#5A1A0A", r: 5 }, mouth: null,
    art: () => (
      <>
        <Two><path d="M60 206 Q10 170 14 96 Q34 128 48 122 Q36 92 46 66 Q58 108 82 130 Z" fill="#E0502A" /></Two>
        <path d="M48 206 Q52 142 100 138 Q148 142 152 206 Z" fill="#F2842E" />
        <path d="M100 66 Q70 48 78 8 Q90 34 98 30 Q96 14 108 2 Q108 26 116 34 Q124 28 122 16 Q138 46 100 66 Z" fill="#F7B53A" />
        <circle cx="100" cy="100" r="44" fill="#F2842E" />
        <path d="M66 84 Q84 72 100 92 Q116 72 134 84 Q138 116 100 140 Q62 116 66 84 Z" fill="#FBD46A" />
        <path d="M88 106 Q100 98 112 106 L100 130 Z" fill="#7A3A14" />
        <path d="M78 164 q8 9 16 0 M106 164 q8 9 16 0 M92 182 q8 9 16 0" stroke="#FBD46A" strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  mushroom: {
    label: "Champignon", group: "Les créatures", top: 28, wide: 1.1, eyes: { y: 120, dx: 15 }, mouth: { y: 140, w: 8 },
    art: (a) => (
      <>
        <path d="M66 96 Q58 168 48 206 H152 Q142 168 134 96 Z" fill="#F1E4CC" />
        <path d="M66 100 Q100 116 134 100 L135 110 Q100 124 65 110 Z" fill="#CDB994" />
        <path d="M22 96 Q26 28 100 26 Q174 28 178 96 Q140 110 100 108 Q60 110 22 96 Z" fill={a} />
        <g fill={IVORY}><circle cx="100" cy="56" r="15" /><ellipse cx="54" cy="74" rx="11" ry="13" /><ellipse cx="146" cy="74" rx="11" ry="13" /><circle cx="80" cy="92" r="6" /><circle cx="122" cy="92" r="6" /></g>
        <Two><circle cx="72" cy="134" r="6" fill="#F06F6F" opacity=".4" /></Two>
      </>
    ),
  },
  cactus: {
    label: "Cactus", group: "Les créatures", top: 38, wide: 0.9, eyes: { y: 92, dx: 15 }, mouth: { y: 112, w: 9 },
    art: (a) => (
      <>
        <path d="M34 90 v18 q0 20 26 20 M166 74 v22 q0 24 -26 24" stroke="#4E9A5A" strokeWidth="22" fill="none" strokeLinecap="round" />
        <path d="M62 176 V78 Q62 38 100 38 Q138 38 138 78 V176 Z" fill="#5FB06A" />
        <path d="M80 50 V170 M100 42 V72 M100 126 V170 M120 50 V170" stroke="#3E8248" strokeWidth="3" opacity=".6" />
        <path d="M62 66 l-8 -4 M62 142 l-8 4 M138 58 l8 -4 M138 146 l8 4 M34 84 l-9 -3 M166 70 l9 -3" stroke={IVORY} strokeWidth="3" strokeLinecap="round" />
        <path d="M46 162 H154 L146 206 H54 Z" fill={a} />
        <path d="M42 156 H158 V172 H42 Z" fill={a} />
        <path d="M46 172 H154" stroke={INK} strokeOpacity=".3" strokeWidth="5" />
      </>
    ),
  },
  /* ------------------------------------------------------------------ Good things to eat */
  donut: {
    label: "Donut", group: "La gourmandise", top: 36, eyes: { y: 74, dx: 24, r: 5 }, mouth: { y: 156, w: 10, color: "#5A2A1A" },
    art: (a) => (
      <>
        <circle cx="100" cy="106" r="72" fill="#D9A05E" />
        <path d="M34 104 Q34 40 100 40 Q166 40 166 104 Q160 124 150 114 Q144 146 126 136 Q112 156 96 142 Q78 156 70 136 Q50 144 48 116 Q38 124 34 104 Z" fill={a} />
        <circle cx="100" cy="106" r="22" fill="#1E1A1E" />
        <circle cx="100" cy="106" r="22" fill="none" stroke="#B57E40" strokeWidth="5" />
        <g strokeWidth="5" strokeLinecap="round"><path d="M58 88 l8 -6 M112 54 l8 4 M146 88 l2 9" stroke="#FFF6D8" /><path d="M86 52 l-8 4 M54 112 l8 4 M138 118 l7 -5" stroke="#5FB3E8" /><path d="M100 64 h9 M132 66 l4 -7 M82 132 l8 3" stroke="#F7CC4E" /></g>
      </>
    ),
  },
  burger: {
    label: "Burger", group: "La gourmandise", top: 38, wide: 1.1, eyes: { y: 78, dx: 18, r: 5 }, mouth: { y: 94, w: 10 },
    art: (a) => (
      <>
        <path d="M34 148 H166 Q166 180 140 180 H60 Q34 180 34 148 Z" fill="#D9954A" />
        <rect x="28" y="130" width="144" height="22" rx="11" fill="#5A2E1A" />
        <path d="M30 122 H170 L150 138 L132 126 L112 142 L92 126 L70 138 L52 126 Z" fill="#F7C23A" />
        <path d="M26 118 q12 -12 24 0 q12 12 25 0 q12 -12 25 0 q12 12 25 0 q12 -12 25 0 q12 12 24 0 v8 H26 Z" fill="#7CC04E" />
        <path d="M34 108 H166" stroke={a} strokeWidth="11" strokeLinecap="round" />
        <path d="M30 104 Q32 38 100 38 Q168 38 170 104 Z" fill="#E8A95A" />
        <g fill="#FFF3D0"><ellipse cx="72" cy="58" rx="5" ry="3" transform="rotate(-24 72 58)" /><ellipse cx="100" cy="50" rx="5" ry="3" /><ellipse cx="130" cy="58" rx="5" ry="3" transform="rotate(24 130 58)" /><ellipse cx="50" cy="78" rx="5" ry="3" transform="rotate(-40 50 78)" /><ellipse cx="150" cy="78" rx="5" ry="3" transform="rotate(40 150 78)" /></g>
      </>
    ),
  },
  pizza: {
    label: "Pizza", group: "La gourmandise", top: 42, wide: 1.2, eyes: { y: 86, dx: 19 }, mouth: { y: 110, w: 11 },
    art: (a) => (
      <>
        <path d="M34 58 L100 192 L166 58 Z" fill="#F7C95A" />
        <path d="M46 82 L52 104 Q58 112 60 100 M150 92 L144 114 Q138 122 138 108" stroke="#F7C95A" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M26 58 Q24 40 46 40 Q100 28 154 40 Q176 40 174 58 Q170 70 154 66 Q100 54 46 66 Q30 70 26 58 Z" fill="#C98242" />
        <circle cx="66" cy="78" r="9" fill={a} />
        <circle cx="136" cy="76" r="8" fill={a} />
        <circle cx="100" cy="140" r="11" fill={a} />
        <path d="M100 66 q9 4 4 10 q-10 0 -4 -10 Z M84 130 q-9 0 -7 -8 q9 0 7 8 Z" fill="#4E9A4A" />
      </>
    ),
  },
  icecream: {
    label: "Glace", group: "La gourmandise", top: 30, wide: 0.9, eyes: { y: 78, dx: 16 }, mouth: { y: 98, w: 9 },
    art: (a) => (
      <>
        <path d="M56 116 L100 204 L144 116 Z" fill="#D9A05E" />
        <path d="M66 136 L118 168 M80 164 L112 182 M134 136 L82 168 M76 116 L128 148 M124 116 L72 148" stroke="#A8713A" strokeWidth="3" />
        <path d="M50 78 Q50 28 100 28 Q150 28 150 78 V112 Q146 126 136 116 Q130 136 118 122 Q108 140 96 122 Q86 134 78 118 Q64 130 60 116 Q50 122 50 108 Z" fill={a} />
        <path d="M68 60 Q74 42 92 40" stroke="#FFF" strokeOpacity=".55" strokeWidth="6" fill="none" strokeLinecap="round" />
        <Two><circle cx="70" cy="92" r="7" fill="#FFF" opacity=".25" /></Two>
      </>
    ),
  },
  onigiri: {
    label: "Onigiri", group: "La gourmandise", top: 36, wide: 0.8, eyes: { y: 102, dx: 20 }, mouth: { y: 122, w: 9 },
    art: (a) => (
      <>
        <path d="M100 34 Q116 34 126 52 L172 142 Q180 176 146 176 H54 Q20 176 28 142 L74 52 Q84 34 100 34 Z" fill="#F7F5EF" />
        <path d="M68 138 H132 V176 H68 Z" fill="#1E2A22" />
        <g fill="#DCD8CC"><ellipse cx="96" cy="58" rx="5" ry="3" /><ellipse cx="116" cy="74" rx="5" ry="3" /><ellipse cx="78" cy="78" rx="5" ry="3" /><ellipse cx="50" cy="140" rx="5" ry="3" /><ellipse cx="152" cy="146" rx="5" ry="3" /><ellipse cx="46" cy="160" rx="5" ry="3" /></g>
        <Two><circle cx="64" cy="116" r="8" fill={a} opacity=".5" /></Two>
      </>
    ),
  },
  avocado: {
    label: "Avocat", group: "La gourmandise", top: 30, wide: 0.75, eyes: { y: 84, dx: 16 }, mouth: { y: 104, w: 9 },
    art: (a) => (
      <>
        <path d="M100 26 Q134 28 140 76 Q168 108 160 146 Q150 188 100 188 Q50 188 40 146 Q32 108 60 76 Q66 28 100 26 Z" fill="#3E6A34" />
        <path d="M100 38 Q126 42 130 82 Q156 112 148 144 Q138 176 100 176 Q62 176 52 144 Q44 112 70 82 Q74 42 100 38 Z" fill="#D9E68E" />
        <circle cx="100" cy="146" r="22" fill="#8A5A34" />
        <path d="M88 140 Q92 130 102 130" stroke="#FFF" strokeOpacity=".5" strokeWidth="5" fill="none" strokeLinecap="round" />
        <Two><circle cx="72" cy="98" r="7" fill={a} opacity=".45" /></Two>
      </>
    ),
  },
  /* ------------------------------------------------------------------ The sky */
  sun: {
    label: "Soleil", group: "Le ciel", top: 54, eyes: { y: 96, dx: 19, r: 5 }, mouth: { y: 118, w: 14, color: "#8A3A0A" },
    art: () => (
      <>
        <g fill="#F29A2E">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M88 46 L100 12 L112 46 Z" transform={`rotate(${i * 30} 100 102)`} />)}</g>
        <circle cx="100" cy="102" r="54" fill="#FBD04A" />
        <Two><circle cx="64" cy="114" r="9" fill="#F2842E" opacity=".45" /></Two>
      </>
    ),
  },
  moon: {
    label: "Lune", group: "Le ciel", top: 32, wide: 1.1, eyes: { y: 98, dx: 19, iris: "#2A2E46" }, mouth: { y: 122, w: 8, color: "#2A2E46" },
    art: (a) => (
      <>
        <circle cx="100" cy="102" r="70" fill="#DDE1EC" />
        <path d="M140 44 Q196 104 140 160 Q170 140 170 102 Q170 64 140 44 Z" fill="#A9B0C6" />
        <g fill="#B9C0D2"><circle cx="66" cy="66" r="12" /><circle cx="136" cy="136" r="14" /><circle cx="128" cy="62" r="8" /><circle cx="58" cy="136" r="8" /><circle cx="100" cy="156" r="6" /></g>
        <path d="M22 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z M176 32 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z" fill={a} />
      </>
    ),
  },
  planet: {
    label: "Planète", group: "Le ciel", top: 44, eyes: { y: 88, dx: 18 }, mouth: { y: 108, w: 9 },
    art: (a) => (
      <>
        <path d="M34 128 Q0 104 24 92 Q60 82 120 100" stroke={GOLD} strokeWidth="9" fill="none" opacity=".55" />
        <circle cx="100" cy="102" r="58" fill={a} />
        <path d="M46 82 Q100 66 154 80 M44 122 Q80 136 122 156" stroke="#FFF" strokeOpacity=".22" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M100 160 Q158 158 158 102 Q158 66 126 50 Q150 100 100 160 Z" fill={INK} opacity=".18" />
        <path d="M22 116 Q60 152 130 146 Q194 138 182 112 Q178 102 156 96" stroke={GOLD} strokeWidth="10" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  star: {
    label: "Étoile", group: "Le ciel", top: 40, wide: 0.7, eyes: { y: 102, dx: 16, r: 5 }, mouth: { y: 122, w: 10 },
    art: (a) => (
      <>
        <path d="M100 18 L124 74 L184 80 L139 120 L152 180 L100 149 L48 180 L61 120 L16 80 L76 74 Z" fill={a} stroke={a} strokeWidth="12" strokeLinejoin="round" />
        <Two><circle cx="68" cy="116" r="7" fill="#FFF" opacity=".3" /></Two>
      </>
    ),
  },
  cloud: {
    label: "Nuage", group: "Le ciel", top: 46, eyes: { y: 104, dx: 20 }, mouth: { y: 124, w: 9 },
    art: (a) => (
      <>
        <g fill="#C6D0E0"><circle cx="54" cy="122" r="32" /><circle cx="146" cy="122" r="32" /><rect x="50" y="110" width="100" height="44" /></g>
        <g fill="#EEF2F8"><circle cx="56" cy="114" r="32" /><circle cx="144" cy="114" r="32" /><circle cx="82" cy="84" r="34" /><circle cx="122" cy="86" r="36" /><rect x="54" y="96" width="92" height="50" /></g>
        <path d="M66 164 l-7 16 M100 164 l-7 16 M134 164 l-7 16" stroke={a} strokeWidth="7" strokeLinecap="round" />
        <Two><circle cx="66" cy="118" r="7" fill={a} opacity=".4" /></Two>
      </>
    ),
  },
  /* ------------------------------------------------------------------ The machines */
  arcade: {
    label: "Borne d'arcade", group: "Les machines", top: 30, wide: 1.1, eyes: { y: 86, dx: 16, iris: "#7CF29A", r: 6 }, mouth: { y: 108, w: 11, color: "#7CF29A" },
    art: (a) => (
      <>
        <path d="M44 206 V42 Q44 30 56 30 H144 Q156 30 156 42 V206 Z" fill={a} />
        <rect x="54" y="38" width="92" height="20" rx="4" fill="#FFF3C9" />
        <path d="M64 48 h12 M82 48 h20 M110 48 h26" stroke={a} strokeWidth="6" strokeLinecap="round" />
        <rect x="54" y="66" width="92" height="62" rx="8" fill="#0E1A16" />
        <path d="M34 146 L54 136 H146 L166 146 V166 H34 Z" fill="#26262E" />
        <path d="M66 152 V136" stroke={STEEL} strokeWidth="5" />
        <circle cx="66" cy="134" r="8" fill="#E03A48" />
        <circle cx="106" cy="150" r="6" fill="#F7CC4E" /><circle cx="124" cy="148" r="6" fill="#5FB3E8" /><circle cx="142" cy="150" r="6" fill="#7CC04E" />
        <rect x="84" y="178" width="32" height="20" rx="3" fill={INK} opacity=".45" />
      </>
    ),
  },
  bulb: {
    label: "Ampoule", group: "Les machines", top: 28, wide: 0.9, eyes: { y: 86, dx: 17, iris: "#5A3A0A" }, mouth: { y: 108, w: 10, color: "#5A3A0A" },
    art: (a) => (
      <>
        <circle cx="100" cy="88" r="76" fill="#FFE27A" opacity=".16" />
        <path d="M46 86 Q46 28 100 28 Q154 28 154 86 Q154 112 132 128 Q124 136 124 148 H76 Q76 136 68 128 Q46 112 46 86 Z" fill="#FFE27A" />
        <path d="M62 78 Q66 48 92 42" stroke="#FFF" strokeOpacity=".85" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M84 148 V130 L92 122 L100 130 L108 122 L116 130 V148" stroke="#D98A1E" strokeWidth="3.500" fill="none" />
        <path d="M74 146 H126 V158 H74 Z M76 162 H124 V174 H76 Z M80 178 H120 L112 194 H88 Z" fill={STEEL} />
        <path d="M74 160 H126 M76 176 H124" stroke={a} strokeWidth="5" />
      </>
    ),
  },
  drone: {
    label: "Drone", group: "Les machines", top: 62, eyes: { y: 104, dx: 0, iris: "#FF5A5A", r: 9 }, mouth: null,
    art: (a) => (
      <>
        <Two><path d="M64 96 L28 66" stroke={DARK_STEEL} strokeWidth="9" strokeLinecap="round" /><rect x="22" y="50" width="10" height="18" rx="3" fill={DARK_STEEL} /><ellipse cx="27" cy="50" rx="30" ry="5" fill={IVORY} opacity=".5" /></Two>
        <Two><path d="M72 138 L58 170 H40" stroke={DARK_STEEL} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></Two>
        <rect x="52" y="62" width="96" height="82" rx="34" fill="#D9DDE6" />
        <path d="M52 98 Q52 62 86 62 H114 Q148 62 148 98 Z" fill={a} />
        <circle cx="100" cy="104" r="28" fill="#14181F" />
        <circle cx="100" cy="104" r="18" fill="#2A3444" />
        <circle cx="92" cy="94" r="5" fill="#FFF" opacity=".5" />
        <circle cx="134" cy="126" r="4" fill="#7CF29A" />
      </>
    ),
  },
  /* ------------------------------------------------------------------ The pieces */
  queenpiece: {
    label: "Dame", group: "Les pièces", top: 40, wide: 1, eyes: { y: 100, dx: 15 }, mouth: { y: 120, w: 9 },
    art: (a) => (
      <>
        <path d="M44 206 Q52 172 74 164 H126 Q148 172 156 206 Z" fill={a} />
        <rect x="58" y="148" width="84" height="16" rx="8" fill={a} />
        <path d="M66 150 L40 58 L68 88 L78 42 L100 82 L122 42 L132 88 L160 58 L134 150 Z" fill={a} stroke={a} strokeWidth="5" strokeLinejoin="round" />
        <g fill={a}><circle cx="38" cy="52" r="8" /><circle cx="78" cy="36" r="8" /><circle cx="122" cy="36" r="8" /><circle cx="162" cy="52" r="8" /></g>
        <path d="M44 206 Q52 172 74 164 H126 Q148 172 156 206 Z" fill={INK} opacity=".14" />
        <path d="M66 140 H134" stroke={INK} strokeOpacity=".2" strokeWidth="5" />
      </>
    ),
  },
  kingpiece: {
    label: "Roi blanc", group: "Les pièces", top: 52, eyes: { y: 96, dx: 16 }, mouth: { y: 118, w: 9 },
    art: (a) => (
      <>
        <path d="M44 206 Q52 172 74 164 H126 Q148 172 156 206 Z" fill={IVORY} />
        <rect x="58" y="148" width="84" height="16" rx="8" fill={IVORY} />
        <path d="M66 150 L48 82 Q52 60 78 64 Q90 52 100 52 Q110 52 122 64 Q148 60 152 82 L134 150 Z" fill={IVORY} />
        <path d="M100 54 V14 M84 28 H116" stroke={a} strokeWidth="11" strokeLinecap="round" />
        <path d="M44 206 Q52 172 74 164 H126 Q148 172 156 206 Z" fill={INK} opacity=".12" />
        <path d="M66 140 H134 M64 156 H136" stroke={a} strokeWidth="5" />
      </>
    ),
  },
};

export const MORE_HATS: Record<string, Extra> = {
  cowboy: { label: "Chapeau de cow-boy", art: (a) => <><path d="M-70 -4 Q-52 18 0 14 Q52 18 70 -4 Q40 8 0 6 Q-40 8 -70 -4 Z" fill="#7A4E2A" /><path d="M-34 8 Q-38 -30 -18 -36 Q-8 -38 0 -28 Q8 -38 18 -36 Q38 -30 34 8 Q0 16 -34 8 Z" fill="#8E5E34" /><path d="M-35 -2 Q0 8 35 -2 V8 Q0 18 -35 8 Z" fill={a} /></> },
  tricorn: { label: "Chapeau de pirate", art: (a) => <><path d="M-62 10 Q-60 -26 -22 -22 Q0 -50 22 -22 Q60 -26 62 10 Q0 -10 -62 10 Z" fill="#1A1A20" /><path d="M-62 10 Q0 -10 62 10" stroke={a} strokeWidth="5" fill="none" /><circle cy="-22" r="8" fill={IVORY} /><path d="M-4 -16 h8 v6 h-8 Z" fill={IVORY} /><circle cx="-3" cy="-23" r="2" fill="#1A1A20" /><circle cx="3" cy="-23" r="2" fill="#1A1A20" /></> },
  viking: { label: "Casque à cornes", art: () => <><path d="M-34 -4 Q-70 -10 -66 -50 Q-50 -24 -24 -20 Z" fill={IVORY} /><path d="M34 -4 Q70 -10 66 -50 Q50 -24 24 -20 Z" fill={IVORY} /><path d="M-42 14 Q-42 -34 0 -34 Q42 -34 42 14 Q0 0 -42 14 Z" fill={DARK_STEEL} /><path d="M-42 6 Q0 -8 42 6 V15 Q0 1 -42 15 Z M-5 -34 H5 V4 H-5 Z" fill={GOLD} /></> },
  santa: { label: "Bonnet de Noël", art: (a) => <><path d="M-40 10 Q-32 -40 12 -42 Q46 -38 56 -2 Q42 -16 30 -14 L40 10 Q0 -4 -40 10 Z" fill={a} /><path d="M-44 6 Q0 -10 44 6 V20 Q0 4 -44 20 Z" fill="#F6F4EF" /><circle cx="56" cy="2" r="10" fill="#F6F4EF" /></> },
  graduate: { label: "Diplômé", art: (a) => <><path d="M-30 -8 H30 V12 Q0 22 -30 12 Z" fill="#17171A" /><path d="M0 -36 L62 -14 L0 8 L-62 -14 Z" fill="#26262C" /><path d="M0 -14 L46 -10 V16" stroke={a} strokeWidth="4" fill="none" /><path d="M41 14 h10 l3 16 h-16 Z" fill={a} /></> },
  propeller: { label: "Casquette à hélice", art: (a) => <><path d="M-40 12 Q-40 -26 0 -26 Q40 -26 40 12 Q0 0 -40 12 Z" fill={a} /><path d="M-14 -24 Q-22 -8 -20 4 Q0 0 20 4 Q22 -8 14 -24 Q0 -28 -14 -24 Z" fill="#F7CC4E" /><path d="M0 -26 V-42" stroke={DARK_STEEL} strokeWidth="4" /><path d="M0 -42 Q-18 -56 -36 -44 Q-18 -34 0 -42 Q18 -28 36 -40 Q18 -52 0 -42 Z" fill="#E03A48" /></> },
  tiara: { label: "Diadème", art: (a) => <><path d="M-38 14 Q-36 -8 -20 -8 Q-10 -8 0 -30 Q10 -8 20 -8 Q36 -8 38 14 Q0 -4 -38 14 Z" fill={STEEL} /><path d="M-38 14 Q0 -4 38 14" stroke={IVORY} strokeWidth="4" fill="none" /><path d="M0 -20 l7 9 -7 9 -7 -9 Z" fill={a} /><circle cx="-22" cy="0" r="4" fill={a} /><circle cx="22" cy="0" r="4" fill={a} /></> },
  bunny: { label: "Oreilles de lapin", art: (a) => <>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M10 6 Q-2 -48 20 -56 Q40 -46 30 8 Z" fill="#F4F1EA" /><path d="M16 0 Q10 -36 21 -44 Q32 -36 25 2 Z" fill={a} opacity=".7" /></g>)}<path d="M-42 14 Q0 -8 42 14" stroke="#F4F1EA" strokeWidth="6" fill="none" strokeLinecap="round" /></> },
  catears: { label: "Oreilles de chat", art: (a) => <>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M14 4 L36 -36 L48 20 Z" fill="#22222A" /><path d="M23 2 L35 -20 L41 12 Z" fill={a} /></g>)}<path d="M-46 20 Q0 -14 46 20" stroke="#22222A" strokeWidth="6" fill="none" strokeLinecap="round" /></> },
  sombrero: { label: "Sombrero", art: (a) => <><path d="M-78 -8 Q-60 20 0 20 Q60 20 78 -8 Q48 6 0 4 Q-48 6 -78 -8 Z" fill="#E3BC6A" /><path d="M-66 4 Q0 26 66 4" stroke={a} strokeWidth="5" fill="none" strokeDasharray="9 6" /><path d="M-28 8 Q-22 -42 0 -44 Q22 -42 28 8 Q0 14 -28 8 Z" fill="#E3BC6A" /><path d="M-28 -4 Q0 4 28 -4 V8 Q0 14 -28 8 Z" fill={a} /></> },
  beret: { label: "Béret", art: (a) => <><path d="M-48 8 Q-58 -26 -6 -30 Q52 -32 50 -4 Q46 10 0 4 Q-30 2 -48 8 Z" fill={a} /><path d="M-40 10 Q0 -2 40 8" stroke={INK} strokeOpacity=".4" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M-2 -30 l4 -10" stroke={a} strokeWidth="5" strokeLinecap="round" /></> },
  leaf: { label: "Pousse", art: (a) => <><path d="M0 8 Q-2 -12 0 -24" stroke="#4E8A3C" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M0 -22 Q-34 -20 -36 -44 Q-6 -48 0 -22 Z" fill="#7CC04E" /><path d="M0 -22 Q34 -18 38 -42 Q8 -50 0 -22 Z" fill={a} /></> },
  mohawk: { label: "Crête", art: (a) => <path d="M-30 12 L-36 -14 L-22 -10 L-24 -40 L-8 -26 L0 -56 L8 -26 L24 -40 L22 -10 L36 -14 L30 12 Q0 0 -30 12 Z" fill={a} /> },
  bow: { label: "Nœud", art: (a) => <g transform="translate(-24 0) rotate(-14)"><path d="M0 0 L-26 -16 V16 Z M0 0 L26 -16 V16 Z" fill={a} stroke={INK} strokeOpacity=".3" strokeWidth="2" /><circle r="8" fill={a} stroke={INK} strokeOpacity=".3" strokeWidth="2" /></g> },
};

export const MORE_ITEMS: Record<string, Item> = {
  hearts: { label: "Lunettes cœur", art: ({ eyes: { y, dx = 17 } }, a) => <g>{[-1, 1].map((s) => <path key={s} transform={`translate(${100 + s * Math.max(dx, 16)} ${y})`} d="M0 15 Q-19 3 -15 -8 Q-8 -16 0 -6 Q8 -16 15 -8 Q19 3 0 15 Z" fill={a} fillOpacity=".75" stroke={IVORY} strokeWidth="3" />)}</g> },
  cinema: { label: "Lunettes 3D", art: ({ eyes: { y, dx = 17 } }) => { const d = Math.max(dx, 17); return <><path d={`M${100 - d - 19} ${y - 14} H${100 + d + 19} V${y + 13} H${108} L100 ${y + 4} L92 ${y + 13} H${100 - d - 19} Z`} fill="#F7F5EF" /><rect x={100 - d - 13} y={y - 8} width="24" height="15" fill="#E03A48" fillOpacity=".85" /><rect x={100 + d - 11} y={y - 8} width="24" height="15" fill="#3A8FE8" fillOpacity=".85" /></>; } },
  mask: { label: "Masque de bal", art: ({ eyes: { y, dx = 17 } }, a) => { const d = Math.max(dx, 16); return <path fillRule="evenodd" d={`M100 ${y - 10} Q${100 + d} ${y - 26} ${100 + d + 28} ${y - 18} Q${100 + d + 20} ${y + 18} ${100 + d} ${y + 16} Q108 ${y + 14} 100 ${y + 6} Q92 ${y + 14} ${100 - d} ${y + 16} Q${100 - d - 20} ${y + 18} ${100 - d - 28} ${y - 18} Q${100 - d} ${y - 26} 100 ${y - 10} Z M${100 - d - 9} ${y} a9 8 0 1 0 18 0 a9 8 0 1 0 -18 0 M${100 + d - 9} ${y} a9 8 0 1 0 18 0 a9 8 0 1 0 -18 0`} fill={a} stroke={GOLD} strokeWidth="2.500" />; } },
  blush: { label: "Joues roses", art: ({ eyes: { y, dx = 17 } }) => <g fill="#F2607E" opacity=".55"><ellipse cx={100 - dx - 12} cy={y + 17} rx="10" ry="6" /><ellipse cx={100 + dx + 12} cy={y + 17} rx="10" ry="6" /></g> },
  tear: { label: "Larme", art: ({ eyes: { y, dx = 17 } }) => <path d={`M${100 + dx + 2} ${y + 9} q9 14 0 19 q-9 -5 0 -19 Z`} fill="#7FD0FF" stroke="#FFF" strokeOpacity=".6" strokeWidth="1.500" /> },
  beard: { label: "Barbe", art: ({ mouth, eyes }) => { const y = mouth?.y ?? eyes.y + 28; return <path fillRule="evenodd" d={`M58 ${y - 14} Q74 ${y - 6} 100 ${y - 10} Q126 ${y - 6} 142 ${y - 14} Q146 ${y + 30} 100 ${y + 44} Q54 ${y + 30} 58 ${y - 14} Z M84 ${y + 1} Q100 ${y + 15} 116 ${y + 1} Q100 ${y - 8} 84 ${y + 1} Z`} fill="#4A2E1C" />; } },
  pipe: { label: "Pipe à bulles", art: ({ mouth, eyes }, a) => { const y = mouth?.y ?? eyes.y + 28; return <><path d={`M106 ${y + 2} Q124 ${y + 16} 138 ${y + 10}`} stroke="#5A3A22" strokeWidth="6" fill="none" strokeLinecap="round" /><path d={`M132 ${y - 6} h22 v14 q0 10 -11 10 q-11 0 -11 -10 Z`} fill="#7A4E2A" /><g fill="none" stroke={a} strokeWidth="3"><circle cx="146" cy={y - 20} r="7" /><circle cx="158" cy={y - 36} r="10" /><circle cx="142" cy={y - 44} r="4" /></g></>; } },
  tie: { label: "Cravate", art: (_h, a) => <><path d="M76 150 L100 166 L124 150 L118 172 L100 164 L82 172 Z" fill={IVORY} /><path d="M92 162 H108 L104 172 L112 200 H88 L96 172 Z" fill={a} stroke={INK} strokeOpacity=".3" strokeWidth="1.500" /></> },
  chain: { label: "Chaîne en or", art: () => <><path d="M64 150 Q100 200 136 150" stroke={GOLD} strokeWidth="7" fill="none" strokeDasharray="8 3" /><circle cx="100" cy="180" r="13" fill={GOLD} stroke="#A87E1E" strokeWidth="2.500" /><path d="M96 187 h8 M97 186 q1 -5 0 -8 h6 q-1 3 0 8 M100 172 a3.500 3.500 0 1 0 .1 0" fill="#A87E1E" stroke="#A87E1E" strokeWidth="1.500" /></> },
  book: { label: "Livre", art: (_h, a) => <g transform="rotate(-8 100 184)"><path d="M100 166 Q80 156 58 162 V194 Q80 188 100 198 Q120 188 142 194 V162 Q120 156 100 166 Z" fill={a} /><path d="M100 168 Q82 160 64 165 V188 Q82 184 100 192 Q118 184 136 188 V165 Q118 160 100 168 Z" fill="#F7F3E6" /><path d="M100 168 V192 M72 172 q10 -1 20 3 M72 180 q10 -1 20 3 M108 175 q10 -4 20 -3 M108 183 q10 -4 20 -3" stroke="#B5A680" strokeWidth="2" fill="none" /></g> },
  wand: { label: "Baguette magique", art: (_h, a) => <><path d="M140 184 L164 126" stroke="#3A2418" strokeWidth="7" strokeLinecap="round" /><path d="M166 98 l5 13 14 1 -11 9 4 13 -12 -7 -12 7 4 -13 -11 -9 14 -1 Z" fill="#FFF3C9" stroke={a} strokeWidth="2.500" strokeLinejoin="round" /></> },
  balloon: { label: "Ballon", art: (_h, a) => <><path d="M160 108 Q152 140 158 186" stroke={IVORY} strokeWidth="2.500" fill="none" /><ellipse cx="160" cy="80" rx="21" ry="27" fill={a} /><path d="M154 108 h12 l-6 -6 Z" fill={a} /><path d="M150 70 Q152 60 160 60" stroke="#FFF" strokeOpacity=".65" strokeWidth="4" fill="none" strokeLinecap="round" /></> },
  gamepad: { label: "Manette", art: (_h, a) => <><path d="M66 164 H134 Q152 164 154 188 Q152 204 138 196 L126 186 H74 L62 196 Q48 204 46 188 Q48 164 66 164 Z" fill="#26262E" stroke={a} strokeWidth="3" /><path d="M66 175 h14 M73 168 v14" stroke={IVORY} strokeWidth="5" /><circle cx="122" cy="178" r="4" fill="#E03A48" /><circle cx="133" cy="172" r="4" fill="#5FB3E8" /></> },
  trophy: { label: "Coupe", art: (_h, a) => <g transform="translate(150 158)"><path d="M-16 -20 H16 Q16 8 0 10 Q-16 8 -16 -20 Z" fill={GOLD} /><path d="M-16 -15 q-14 0 -9 11 q4 6 12 6 M16 -15 q14 0 9 11 q-4 6 -12 6" stroke={GOLD} strokeWidth="4" fill="none" /><path d="M-3 9 h6 v9 h-6 Z M-12 18 h24 v9 h-24 Z" fill="#A87E1E" /><path d="M0 -14 l3 6 6 1 -4.500 4 1 6 -5.500 -3 -5.500 3 1 -6 -4.500 -4 6 -1 Z" fill={a} /></g> },
};
