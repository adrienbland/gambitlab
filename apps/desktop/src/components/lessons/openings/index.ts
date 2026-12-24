import type { Course, Lesson } from "../types";
import { BLACK_D4 } from "./blackD4";
import { BLACK_E4, frenchCourse } from "./blackE4";
import { GAMBITS } from "./gambits";
import { MORE_BLACK } from "./moreBlack";
import { MORE_GAMBITS } from "./moreGambits";
import { MORE_WHITE } from "./moreWhite";
import { WHITE_D4 } from "./whiteD4";
import { WHITE_E4, italianCourse } from "./whiteE4";

/** Every opening course, in the order of the catalogue. The first Italian and French lessons are older. */
export function openingCourses(italian: Lesson[], french: Lesson[]): Course[] {
  return [
    italianCourse(italian),
    ...Object.values(WHITE_E4),
    ...Object.values(WHITE_D4),
    ...MORE_WHITE,
    frenchCourse(french),
    ...Object.values(BLACK_E4),
    ...Object.values(BLACK_D4),
    ...MORE_BLACK,
    ...Object.values(GAMBITS),
    ...MORE_GAMBITS,
  ];
}
