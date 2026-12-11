import { expect, test } from "vitest";
import { isEven } from "./index";

test("whole numbers are even or odd, below zero too", () => {
  expect([-2, -1, 0, 1, 2].map(isEven)).toEqual([true, false, true, false, true]);
});

test("a fraction is not even", () => {
  expect(isEven(2.5)).toBe(false);
});
