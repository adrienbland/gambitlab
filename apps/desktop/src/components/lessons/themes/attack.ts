import type { Course } from "../types";
import { ATTACK_DEEP } from "./attackDeep";
import { ATTACK_FIRST } from "./attackFirst";
import { ATTACK_GAMES } from "./attackGames";
import { ATTACK_KING } from "./attackKing";

/** Attack courses, from the first attack to the quiet moves of the masters. */
export const ATTACK: Course[] = [...ATTACK_FIRST, ...ATTACK_KING, ...ATTACK_DEEP, ...ATTACK_GAMES];
