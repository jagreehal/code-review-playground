import { expect, test } from "vitest";
import { customersPage } from "./customers-page";

test("page 1 returns the first 10 items (indices 0-9)", () => {
  const arr = Array.from({ length: 30 }, (_, i) => i);
  expect(customersPage(arr, 1)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test("page 2 returns the next 10 items (indices 10-19)", () => {
  const arr = Array.from({ length: 30 }, (_, i) => i);
  expect(customersPage(arr, 2)).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
});
