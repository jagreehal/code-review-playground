import { expect, test } from "vitest";
import { lastItems } from "./last";

test("lastItems takes from the end", () => {
  expect(lastItems([1, 2, 3], 2)).toEqual([2, 3]);
});
