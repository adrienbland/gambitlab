import { LESSON_COUNT } from "@gambitlab/protocol";
import { expect, it } from "vitest";
import { COURSES } from "./courses";

it("the server announces the number of lessons the app really has", () => {
  expect(LESSON_COUNT).toBe(COURSES.reduce((n, c) => n + (c.soon ? 0 : c.lessons.length), 0));
});
