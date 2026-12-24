import type { Course } from "../types";
import { MORE_BLACK_D4 } from "./moreBlackD4";
import { MORE_BLACK_DUTCH } from "./moreBlackDutch";
import { MORE_BLACK_E4 } from "./moreBlackE4";
import { MORE_BLACK_INDIAN } from "./moreBlackIndian";
import { MORE_BLACK_SICILIAN } from "./moreBlackSicilian";

/** More defences for Black. */
export const MORE_BLACK: Course[] = [
  ...MORE_BLACK_SICILIAN,
  ...MORE_BLACK_E4,
  ...MORE_BLACK_INDIAN,
  ...MORE_BLACK_D4,
  ...MORE_BLACK_DUTCH,
];
