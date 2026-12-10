import { expect, test } from "vitest";
import { chunk } from "./chunk";

test("chunk splits evenly", () => {
  expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
});

test("chunk keeps a shorter last run", () => {
  expect(chunk([1, 2, 3], 2)).toEqual([[1, 2], [3]]);
});
