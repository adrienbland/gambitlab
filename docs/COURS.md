# Écrire un cours

Les cours vivent dans `apps/desktop/src/components/lessons/`. Le format compact des ouvertures, de l'attaque et de la défense est décrit en tête de `openings/build.ts` ; `openings/blackE4.ts` (la Caro-Kann) est le modèle à suivre.

## La voix de Maître Aurèle
- Vieux caviste, il tutoie, il est chaleureux. Une image de vin de temps en temps (une par leçon au plus), jamais de moquerie.
- 140 caractères au plus par texte (`say`), 150 pour l'indice et la réussite. Une idée par étape.
- Dire POURQUOI : ce que le coup attaque, défend, prépare. Jamais « bon coup » tout seul. Un mot technique est expliqué à sa première apparition dans les cours débutants.
- Notation française des pièces dans les textes (C F T D R, `...Cf6` pour les noirs), anglaise (SAN) dans les lignes de coups.
- Textes originaux : ne jamais copier ceux de Lichess, de Chess.com ou d'un livre.

## Un cours d'ouverture complet
1. L'idée : les premiers coups, le plan des deux camps, la structure de pions, où vont les pièces.
2. Les variantes principales, une leçon chacune, avec le plan du milieu de partie qui suit (pas seulement des coups).
3. « S'il joue autre chose » (une à trois leçons, identifiant `<cours>-autrement`, `-autrement-2`…) : les coups que les vrais joueurs jouent le plus à la place de la ligne, y compris les coups normaux sans théorie et les erreurs fréquentes. Pour chacun : comment le reconnaître, la bonne réponse, pourquoi, et le plan ensuite.
4. Les pièges, à poser et à éviter.
5. Une ou deux questions (`q`) sur les idées.
La leçon « Pièges et tactiques » (vraies parties) et la révision générale s'ajoutent toutes seules.

## Les outils
- `node scripts/amateur-tree.mjs show "e4 c6 d4 d5" [n] [deep]` : ce que jouent les joueurs de 900 à 1900 à cette position, et la meilleure réponse à chaque coup d'après Stockfish.
- `PROCS=2 node scripts/check-lessons.mjs 14 openings cours1,cours2` : Stockfish relit chaque coup enseigné. « moi » = un coup demandé au joueur perd trop, « alt » = une autre réponse acceptée est mauvaise, « faux » = un coup refusé est en fait aussi bon, « adv » = l'adversaire gaffe (le texte doit le dire). Un gambit a le droit de perdre un peu, à condition que le cours soit honnête : dire ce qu'il vaut contre la bonne défense.
- `cd apps/desktop && npx vitest run src/components/lessons` : coups légaux, longueurs, identifiants uniques.
- `node scripts/opening-puzzles.mjs` : retire les puzzles des ouvertures (`openings/puzzles.ts`).

Une ligne d'échecs ne s'écrit jamais de mémoire sans passer par `check-lessons.mjs`.
