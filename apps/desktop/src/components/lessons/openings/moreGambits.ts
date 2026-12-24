import type { Course } from "../types";
import { GAMBITS_BLACK } from "./moreGambitsBlack";
import { GAMBITS_WHITE } from "./moreGambitsWhite";

/** More gambits, for both sides. */
export const MORE_GAMBITS: Course[] = [...GAMBITS_WHITE, ...GAMBITS_BLACK];
