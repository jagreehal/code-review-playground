import { expect, test } from "vitest";
import { refundCents, splitCents } from "./split";

test("an even split", () => {
  expect(splitCents(1000, 2)).toEqual([500, 500]);
});

test("a refund for half the period", () => {
  expect(refundCents(3000, 15, 30)).toBe(1500);
});
