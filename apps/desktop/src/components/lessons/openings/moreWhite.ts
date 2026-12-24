import type { Course } from "../types";
import * as open from "./moreWhiteOpen";
import * as sicilian from "./moreWhiteSicilian";
import * as semiOpen from "./moreWhiteSemiOpen";

/** More openings for White. */
export const MORE_WHITE: Course[] = [open, sicilian, semiOpen].flatMap((m) => Object.values<Course>(m));
