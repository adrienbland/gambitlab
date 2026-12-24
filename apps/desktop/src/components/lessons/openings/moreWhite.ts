import type { Course } from "../types";
import * as open from "./moreWhiteOpen";
import * as sicilian from "./moreWhiteSicilian";
import * as d4 from "./moreWhiteD4";
import * as semiOpen from "./moreWhiteSemiOpen";

/** More openings for White. */
export const MORE_WHITE: Course[] = [open, sicilian, semiOpen, d4].flatMap((m) => Object.values<Course>(m));
