// The sets of real positions of theme-puzzles.mjs: one per lesson, under the lesson's id.
// themes: Lichess themes, all wanted, "a|b" for either; from/to: ratings; quick: a cheap test on the raw
// position; keep: a test that needs the moves; say: what Aurèle says, in turn; hint, done: when the
// automatic lines (the piece that moves, what the moves did) are not enough.

const sac = (p) => p.san[0].includes("x") || p.has("sacrifice");
const castled = (k) => /^[gh][18]$/.test(k);
const long = (k) => /^[abc][18]$/.test(k);
const mate = (p) => /#$/.test(p.san.at(-1));

export const SETS = {
  "atk-basics-real": {
    themes: "kingsideAttack", from: 800, to: 1450,
    quick: (p) => p.move < 32 && p.pieces > 16,
    keep: (p) => p.san.length >= 3,
    say: [
      "Compte d'abord : combien de tes pièces regardent le roi ? Puis trouve le coup.",
      "Une vraie partie. Une de tes pièces peut rejoindre l'attaque avec gain de temps.",
      "Cherche la case la moins bien gardée autour de son roi.",
      "Il vient de jouer. Qu'est-ce que ce coup ne garde plus ?",
    ],
    idea: "L'attaque arrive au bon moment.",
  },
  "center-king-real": {
    themes: "middlegame|opening", from: 850, to: 1350,
    quick: (p) => p.move < 20 && p.pieces > 20,
    keep: (p) => /^[ed][18]$/.test(p.king) && p.san.length >= 3 && /[+#]/.test(p.san[0]) && (mate(p) || p.gain >= 5),
    say: [
      "Son roi est encore au centre. Ne lui laisse pas le temps de roquer.",
      "Quelle ligne mène à son roi ? Suis-la.",
      "Il n'a pas roqué, et il vient de perdre un temps. Fais-le payer.",
    ],
    idea: "Un roi au centre, une ligne ouverte.",
  },
  "center-king-real-2": {
    themes: "sacrifice|quietMove", from: 1350, to: 1900,
    quick: (p) => p.move < 20 && p.pieces > 20,
    keep: (p) => /^[ed][18]$/.test(p.king) && p.san.length >= 3 && (mate(p) || p.gain >= 3),
    say: [
      "Son roi n'a pas roqué. Combien vaut une ligne ouverte ? Parfois une pièce.",
      "Roi au centre : cherche le coup qui l'empêche de partir, ou qui ouvre la colonne.",
      "Regarde les cases autour du roi e8 (ou e1) : laquelle peut craquer ?",
    ],
    idea: "Le roi au centre n'a pas eu le temps de partir.",
  },
  "f7-real": {
    themes: "attackingF2F7", from: 800, to: 1350,
    keep: (p) => p.san.length >= 3 && /[fegh][27]/.test(p.to),
    say: ["f7, ou f2 si tu as les noirs : qui la défend, et combien de fois ?", "Le point faible du premier jour. Il tient encore ? Vérifie.", "Une case, un seul gardien : son roi. Que peux-tu en tirer ?"],
    idea: "La case f7 (f2) a cédé.",
  },
  "f7-real-2": {
    themes: "attackingF2F7", from: 1350, to: 1950,
    keep: (p) => p.san.length >= 3 && (mate(p) || p.gain >= 2),
    say: ["Encore f7 ou f2, mais il faut voir la suite avant de commencer.", "Le premier coup est tentant. Calcule sa meilleure réponse.", "Le roi garde f7, mais il garde aussi autre chose."],
    idea: "La case f7 (f2) a cédé.",
  },
  "battery-real": {
    themes: "kingsideAttack mate", from: 850, to: 1500,
    quick: (p) => p.uci.length >= 4,
    keep: (p) => p.san.at(-1)[0] === "Q" && p.piece !== "q" && p.piece !== "k",
    say: ["La dame matera, mais il lui faut un partenaire. Lequel ?", "Qui doit jouer d'abord pour que ta dame entre ?", "Deux pièces travaillent ensemble autour du roi. Trouve l'ordre des coups."],
    idea: "La dame et son partenaire ont fini.",
  },
  "greek-real": {
    themes: "kingsideAttack sacrifice", from: 1200, to: 2300, count: 8,
    quick: (p) => /^(d3h7|e4h7|d6h2|e5h2|c2h7|c7h2|f5h7|f4h2)$/.test(p.uci[1]),
    keep: (p) => p.foe("h7") === "p" && p.piece === "b" && p.san.some((s) => /^N[a-h1-8]?g[45]/.test(s)) && !p.san.some((s) => /^Bxg[27]/.test(s)),
    say: [
      "Ton fou voit h7 (h2 avec les noirs). Qui garde la case du cavalier en g5 ?",
      "Les ingrédients y sont-ils ? Fou, cavalier, dame.",
      "Cette fois, prépare-toi : le roi n'ira peut-être pas en g8.",
      "Compte les fuites du roi avant de lancer.",
    ],
    hint: () => "Le cadeau grec : le fou d'abord, le cavalier ensuite.",
    idea: "Le cadeau grec.",
    done: (p) => (p.san.some((x) => /^Qxg[45]/.test(x)) ? "Il a rendu sa dame pour éviter le mat." : p.san.includes("Kg6") || p.san.includes("Kg3") ? "Le roi est sorti du roque : reste à le chasser." : p.san.includes("Kh6") || p.san.includes("Kh3") ? "Au bord, le roi craint surtout le fou de cases noires." : mate(p) ? "Mat. Le cadeau était empoisonné." : "Le cavalier et la dame se rejoignent devant le roi."),
  },
  "double-bishop-real": {
    themes: "sacrifice", from: 1300, to: 2600, plays: 150, pop: 85,
    quick: (p) => /h[27]$/.test(p.uci[1]) && p.uci.slice(1).some((u) => /g[27]$/.test(u)),
    keep: (p) => p.piece === "b" && p.foe("h7") === "p" && p.san.some((s, i) => i > 0 && i % 2 === 0 && /^Bxg[27]/.test(s)),
    say: ["Deux fous, une dame. Rase le roque, un pion après l'autre.", "Le premier fou ouvre, le second suit. Vérifie que ta dame arrive avec échec.", "Cherche aussi le renfort : quelle tour montera ?"],
    hint: () => "Le fou de h7 d'abord, la dame ensuite, puis l'autre fou.",
    done: (p) => (p.san.some((x) => /^Kxg[27]/.test(x)) ? "Il a tout pris : son roi n'a plus un seul pion devant lui." : p.san.some((x) => /^f[3456]$/.test(x)) ? "Il refuse le second fou, mais son abri a disparu." : "Les deux pions du roque sont tombés, la dame est là. Une tour suivra."),
  },
  "castle-sac-real": {
    themes: "kingsideAttack sacrifice", from: 1100, to: 1600,
    quick: (p) => /^[fgh][123678]$/.test(p.to),
    keep: (p) => castled(p.king) && /^[fgh][67]$/.test(p.me === "w" ? p.to : p.to[0] + (9 - Number(p.to[1]))) && !(p.piece === "b" && p.sq(p.to) === "h7") && p.san.length >= 3 && p.piece !== "p",
    say: ["Un mur de trois pions. Lequel se casse le mieux ?", "Une pièce à donner, laquelle, et sur quelle case ?", "Regarde ce que le pion qui reprendra ne gardera plus."],
    idea: "Le roque est ouvert.",
  },
  "castle-sac-real-2": {
    themes: "kingsideAttack sacrifice", from: 1600, to: 2200,
    quick: (p) => p.uci.length >= 5,
    keep: (p) => castled(p.king) && /^[fgh][67]$/.test(p.sq(p.to)) && !(p.piece === "b" && p.sq(p.to) === "h7") && p.piece !== "p",
    say: ["Le sacrifice est là. Mais as-tu vu la suite jusqu'au bout ?", "Après la prise, le roi sort. Où va-t-il, et qui l'attend ?", "Compte tes pièces qui participent. Il en faut trois."],
    idea: "Le roque est ouvert.",
  },
  "rook-lift-real": {
    themes: "kingsideAttack", from: 1050, to: 1900,
    quick: (p) => /^[a-h][3456][fgh][3456]$/.test(p.uci[1]) && p.pieces > 14,
    keep: (p) => p.piece === "r" && !p.san[0].includes("x") && p.from[1] === p.to[1] && castled(p.king),
    say: ["Une de tes tours est à l'étage. Où doit-elle descendre ?", "Une rangée libre vaut une colonne ouverte.", "Quelle pièce ne participe pas encore à l'attaque ?"],
    hint: (p) => `Une tour glisse sur sa rangée, vers la colonne ${p.to[0]}.`,
    idea: "La tour a rejoint l'attaque.",
  },
  "fianchetto-real": {
    themes: "kingsideAttack", from: 1000, to: 1500,
    quick: (p) => p.pieces > 16,
    keep: (p) => p.king === p.sq("g8") && p.foe("g6") === "p" && p.foe("f7") === "p" && p.foe("h7") !== "" && p.foe("g7") !== "p" && p.san.length >= 3 && /^[fgh][67]$/.test(p.sq(p.to)),
    say: ["Le pion est en g6 (g3) : quelles cases ne garde-t-il plus ?", "Le fou du fianchetto est-il là ? Et s'il était parti ?", "Trois pions, et des trous entre eux. Glisse-toi dedans."],
    idea: "Les cases autour de g6 étaient trouées.",
  },
  "fianchetto-real-2": {
    themes: "kingsideAttack", from: 1500, to: 2050,
    quick: (p) => p.pieces > 16 && p.uci.length >= 5,
    keep: (p) => /^[gh][18]$/.test(p.king) && p.foe("g6") === "p" && p.foe("f7") === "p" && p.foe("g7") !== "p" && /^[fgh][567]$/.test(p.sq(p.to)),
    say: ["Le même roque, une attaque plus longue. Cherche la case noire.", "Quelle ligne s'ouvre si ce pion g6 disparaît ?", "Un seul coup garde l'initiative."],
    idea: "Le fianchetto n'a pas tenu.",
  },
};

Object.assign(SETS, {
  "center-sac-real": {
    themes: "sacrifice", from: 1250, to: 1750,
    quick: (p) => p.move < 24 && p.pieces > 20 && /^[def][3456]$/.test(p.to) && p.uci.length >= 4,
    keep: (p) => /^(e6|d5|f5|e5)$/.test(p.sq(p.to)) && /[nbr]/.test(p.piece) && (mate(p) || p.gain >= 2),
    say: ["Une case du centre, gardée par un pion. Et si une pièce s'y posait quand même ?", "Quel pion tient toute sa position ? Fais-le sauter.", "Compte les lignes qui s'ouvrent, pas les points que tu donnes."],
    idea: "Le centre a sauté.",
  },
  "center-sac-real-2": {
    themes: "sacrifice", from: 1750, to: 2350,
    quick: (p) => p.move < 26 && p.pieces > 18 && /^[def][3456]$/.test(p.to) && p.uci.length >= 6,
    keep: (p) => /^(e6|d5|f5|e5)$/.test(p.sq(p.to)) && /[nbr]/.test(p.piece),
    say: ["Le même genre de sacrifice, mais il a plusieurs réponses. Prépare-les toutes.", "Que garde ce pion ? Deux cases, peut-être trois.", "Vois la suite avant de donner : au moins deux coups plus loin."],
    idea: "Le centre a sauté.",
  },
  "opposite-real": {
    themes: "kingsideAttack|queensideAttack", from: 1100, to: 1600,
    quick: (p) => p.pieces > 18 && p.uci.length >= 4,
    keep: (p) => (castled(p.king) && long(p.myKing)) || (long(p.king) && castled(p.myKing)),
    say: ["Roques opposés. Où est la ligne qui mène à son roi ?", "Il attaque de son côté, toi du tien. Sois le premier.", "Son roi a choisi l'autre aile. Va le chercher."],
    idea: "Le premier arrivé l'emporte.",
  },
  "opposite-real-2": {
    themes: "kingsideAttack|queensideAttack", from: 1600, to: 2200,
    quick: (p) => p.pieces > 20 && p.uci.length >= 6,
    keep: (p) => (castled(p.king) && long(p.myKing)) || (long(p.king) && castled(p.myKing)),
    say: ["Chaque temps compte : un échec de plus, et c'est lui qui attend.", "Il menace aussi. Trouve la suite qui ne lui laisse pas la main.", "Une ligne ouverte vaut un pion, parfois une pièce."],
    idea: "Le premier arrivé l'emporte.",
  },
  "defender-real": {
    themes: "capturingDefender|deflection kingsideAttack", from: 1150, to: 1850,
    quick: (p) => p.pieces > 14 && p.uci.length >= 4,
    keep: (p) => castled(p.king) && (mate(p) || p.gain >= 2),
    say: ["Une seule pièce défend son roi. Laquelle ? Et sans elle ?", "Un de ses défenseurs a deux travaux. Donne-lui-en un troisième.", "Avant d'entrer, écarte le garde."],
    idea: "Le garde n'est plus à son poste.",
  },
  "quiet-real": {
    themes: "quietMove kingsideAttack", from: 1350, to: 1850,
    quick: (p) => p.pieces > 14,
    keep: (p) => !/[x+#]/.test(p.san[0]),
    say: ["Pas d'échec utile. Quelle menace ne peut-il pas parer ?", "Cherche une pièce qui peut approcher sans se presser.", "Et si tu ne prenais rien ?"],
    idea: "Le coup calme valait tous les échecs.",
  },
  "quiet-real-2": {
    themes: "quietMove kingsideAttack|exposedKing", from: 1850, to: 2500,
    quick: (p) => p.pieces > 14 && p.uci.length >= 6,
    keep: (p) => p.san.some((s, i) => i % 2 === 0 && !/[x+#]/.test(s)),
    say: ["Quelque part dans la suite, un coup muet décide tout.", "Des échecs, oui, mais ils s'arrêtent. Que joues-tu alors ?", "Ferme d'abord les portes par où il s'enfuirait."],
    idea: "Le coup calme valait tous les échecs.",
  },
  "convert-real": {
    themes: "kingsideAttack crushing|advantage", from: 1200, to: 1950,
    quick: (p) => p.pieces > 14 && p.uci.length >= 6,
    keep: (p) => p.gain >= 3 && !Object.values(p.end).includes("q") && !Object.values(p.end).includes("Q"),
    say: ["Pas de mat ici. Mais une belle récolte t'attend.", "L'attaque force un échange. Lequel te laisse gagnant ?", "Encaisse sans risque : que gagnes-tu au bout de la suite ?"],
    idea: "Une finale gagnée, sans danger.",
  },
});

const inCheck = (p) => p.pre.endsWith("+");
const quiet = (s) => !/[x+#]/.test(s);
const queens = (b) => Object.values(b).filter((c) => c === "q" || c === "Q").length;
/** Draws are rarer in the database: lower the bar */
const draw = { pop: 65, plays: 40 };
const DRAWN = "Partie nulle, arrachée.";

Object.assign(SETS, {
  "threat-real": {
    themes: "defensiveMove|advantage|crushing", from: 800, to: 1450,
    quick: (p) => p.pieces > 14 && p.uci.length >= 4 && p.has("defensiveMove"),
    keep: (p) => p.mateThreat && !/\+/.test(p.san[0]),
    say: ["Il vient de jouer. S'il rejouait tout de suite, que ferait-il ?", "Une menace de mat se cache ici. Trouve-la, puis pare-la.", "Ne regarde pas ce que tu veux prendre. Regarde ce qu'il veut faire."],
    idea: "La menace est parée, l'avantage reste.",
  },
  "five-real": {
    themes: "defensiveMove", from: 950, to: 1650,
    quick: (p) => p.pieces > 14 && p.uci.length >= 4,
    keep: (p) => !inCheck(p) && p.gain >= 1,
    say: ["Prendre, partir, protéger, boucher, contre-attaquer : laquelle ?", "Passe les cinq réponses dans l'ordre. Une seule est bonne.", "Une de tes pièces est en danger, ou ton roi. Que fais-tu ?"],
    idea: "La bonne réponse parmi les cinq.",
  },
  "check-real": {
    themes: "defensiveMove", from: 850, to: 1600,
    quick: (p) => p.pieces > 12 && p.uci.length >= 4,
    keep: inCheck,
    say: ["Échec ! Prendre, boucher ou bouger ?", "Ton roi est attaqué. Les parades ne se valent pas : regarde un coup plus loin.", "Après ta réponse, aura-t-il un autre échec ?"],
    hint: (p) => (p.piece === "k" ? "Cette fois, c'est au roi de bouger." : p.san[0].includes("x") ? "On peut prendre." : "Bouche, avec la pièce qui gagne quelque chose."),
    idea: "L'échec est paré, et il n'y en a pas d'autre.",
  },
  "castled-real": {
    themes: "defensiveMove", from: 1000, to: 1750,
    quick: (p) => p.pieces > 14 && p.uci.length >= 4,
    keep: (p) => castled(p.myKing) && (p.mateThreat || /^[RQ].*[18]/.test(p.san[0])),
    say: ["Ton roi a roqué, et on frappe à la porte. Qui peut l'aider ?", "Regarde ta dernière rangée, et les cases autour de ton roi.", "Un défenseur doit rentrer, ou un pion ouvrir une lucarne."],
    idea: "Le roque a tenu.",
  },
  "traps-real": {
    themes: "opening", from: 850, to: 1600,
    quick: (p) => p.move <= 12 && p.uci.length >= 4 && p.pieces > 24,
    keep: (p) => /[x+]/.test(p.pre) && (p.gain >= 2 || mate(p)),
    say: ["Début de partie, et il vient de prendre quelque chose. Était-ce bien prudent ?", "Un piège, ou une gourmandise ? Vérifie avant de reprendre.", "Il croit avoir gagné du matériel. Montre-lui la suite."],
    idea: "La gourmandise est punie.",
  },
});

/** An enemy pawn, from its fifth rank on, right in front of `square` */
const stops = (p, square) => {
  const d = p.me === "w" ? 1 : -1;
  const rank = Number(square[1]) + d;
  return p.foe(square[0] + rank) === "p" && (p.me === "w" ? rank <= 4 : rank >= 5);
};
/** Enemy pawns already near my king */
const stormers = (p) => {
  const f = "abcdefgh".indexOf(p.myKing[0]);
  let n = 0;
  for (const file of "abcdefgh".slice(Math.max(0, f - 2), f + 3)) for (const r of p.me === "w" ? [2, 3, 4] : [7, 6, 5]) if (p.foe(file + r) === "p") n++;
  return n;
};

Object.assign(SETS, {
  "exch-real": {
    themes: "defensiveMove", from: 1050, to: 1850,
    quick: (p) => p.pieces > 13 && p.uci.length >= 4,
    keep: (p) => queens(p.start) === 2 && queens(p.end) === 0 && !/^Q.*x|xQ/.test(p.san[0]),
    say: ["Son attaque vit de sa dame. Peux-tu la faire disparaître ?", "Cherche le coup qui oblige à échanger.", "Moins de pièces, moins de danger. Mais dans quel ordre ?"],
    idea: "Plus de dames, plus d'attaque.",
  },
  "ctr-real": {
    themes: "defensiveMove|intermezzo", from: 1100, to: 1850,
    quick: (p) => p.pieces > 14 && p.uci.length >= 4 && !p.has("mate"),
    keep: (p) => !inCheck(p) && !p.san[0].includes("x") && (p.san[0].includes("+") || /^[cde][45]/.test(p.san[0])) && p.gain >= 1,
    say: ["Il menace. As-tu plus gros à menacer ?", "Avant de défendre : un échec, ou une frappe au centre ?", "Réponds à sa menace par une autre, plus forte."],
    idea: "Ta menace passait avant la sienne.",
  },
  "blk-real": {
    themes: "defensiveMove|advancedPawn|endgame", from: 1000, to: 1800,
    quick: (p) => p.uci.length >= 4 && p.pieces < 18 && p.has("endgame") && stops(p, p.to),
    keep: (p) => !p.san[0].includes("x") && /^[KNBR]/.test(p.san[0]) && !mate(p),
    say: ["Un pion file vers la dame. Qui se met devant ?", "Bloque d'abord. Tu compteras tes gains après.", "Une pièce doit occuper la bonne case, juste devant ce pion."],
    idea: "Le pion est arrêté net.",
  },
  "storm-real": {
    themes: "defensiveMove", from: 1200, to: 2000,
    quick: (p) => p.pieces > 16 && p.uci.length >= 4,
    keep: (p) => stormers(p) >= 1 && castled(p.myKing) && queens(p.start) === 2 && !inCheck(p),
    say: ["Ses pions sont devant ta porte. Reste calme et compte.", "L'avalanche arrive. Ferme, échange, ou frappe ailleurs ?", "Quelle est sa menace exacte ? Pare celle-là, pas les autres."],
    idea: "L'avalanche s'est arrêtée.",
  },
});

const lostSet = {
  quick: (p) => p.uci.length >= 4 && p.pieces > 12,
  keep: (p) => p.final - p.gain <= -3 && (mate(p) || p.final >= 0),
  say: ["Tu as moins de matériel. Lui a oublié quelque chose.", "Avant d'abandonner : tous les échecs, toutes les prises.", "Il se croit gagnant. Regarde son roi."],
  idea: "La partie est retournée.",
};

Object.assign(SETS, {
  "only-real": {
    themes: "defensiveMove", from: 1350, to: 2100,
    quick: (p) => p.uci.length >= 6 && p.pieces > 10,
    keep: (p) => (inCheck(p) || p.mateThreat) && !p.san[0].includes("x"),
    say: ["Un seul coup tient. Élimine les autres.", "Tout perd, sauf un coup. Quel échec te donnera-t-il après chacun ?", "Prends ton temps : ici, le deuxième meilleur coup perd."],
    idea: "Le seul coup, trouvé.",
  },
  "perp-real": {
    themes: "equality", from: 1000, to: 1900, ...draw,
    quick: (p) => p.uci.length >= 6 && p.pieces > 8,
    keep: (p) => p.san.filter((_, i) => i % 2 === 0).every((s) => s.includes("+")) && p.final < 0,
    say: ["Tu perds. Son roi est-il à l'abri, lui ?", "Cherche deux cases d'où donner échec sans fin.", "Un échec, puis un autre. Peut-il s'échapper ?"],
    idea: "Il ne sort plus des échecs.",
    done: () => `Il ne sort plus des échecs. ${DRAWN}`,
  },
  "lost-real": { ...lostSet, themes: "crushing|mate", from: 900, to: 1500 },
  "lost-real-2": { ...lostSet, themes: "crushing|mate", from: 1500, to: 2100 },
  "hold-real": {
    themes: "equality", from: 1300, to: 2300, ...draw,
    quick: (p) => p.has("endgame") && p.pieces < 13 && p.uci.length >= 4,
    keep: (p) => p.final - p.gain <= 0 && !p.san.filter((_, i) => i % 2 === 0).every((s) => s.includes("+")),
    say: ["Tu es moins bien. Trouve la nulle.", "Quel est son dernier pion utile ? Peux-tu l'avoir ?", "Un seul chemin mène au demi-point."],
    done: () => `Le demi-point est là. ${DRAWN}`,
  },
});
