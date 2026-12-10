import { expect, test } from "vitest";
import { before, lastItems } from "./last";

test("lastItems takes from the end", () => {
  expect(lastItems([1, 2, 3], 2)).toEqual([2, 3]);
});

test("lastItems is empty for no items asked for", () => {
  expect(lastItems([1, 2, 3], 0)).toEqual([]);
  expect(lastItems([1, 2, 3], -1)).toEqual([]);
  expect(lastItems([1, 2, 3], NaN)).toEqual([]);
});

test("before gives the item ahead of the index", () => {
  expect(before([1, 2, 3], 1)).toBe(1);
});

test("before is undefined for the first item", () => {
  expect(before([1, 2, 3], 0)).toBeUndefined();
});
