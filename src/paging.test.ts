import { expect, test } from "vitest";
import { pageCount, pageOf } from "./paging";

test("pageCount counts full pages", () => {
  expect(pageCount(20, 10)).toBe(2);
});

test("pageCount counts a partial last page as a page", () => {
  expect(pageCount(25, 10)).toBe(3);
  expect(pageCount(1, 10)).toBe(1);
  expect(pageCount(0, 10)).toBe(0);
});

test("pageOf returns a full page of items", () => {
  const items = Array.from({ length: 25 }, (_, index) => index + 1);

  expect(pageOf(items, 1, 10)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  expect(pageOf(items, 3, 10)).toEqual([21, 22, 23, 24, 25]);
});
