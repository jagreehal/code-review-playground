import { expect, test } from "vitest";
import { clampTo } from "./clamp-to";

test("a value above the range becomes max", () => {
  expect(clampTo(12, 0, 10)).toBe(10);
  expect(clampTo(4, 0, 10)).toBe(4);
});
