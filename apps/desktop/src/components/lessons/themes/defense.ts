import type { Course } from "../types";
import { DEFENSE_FIRST } from "./defenseFirst";
import { DEFENSE_MIDDLE } from "./defenseMiddle";

/** Defence courses, from seeing a threat to holding a lost position. */
export const DEFENSE: Course[] = [...DEFENSE_FIRST, ...DEFENSE_MIDDLE];
