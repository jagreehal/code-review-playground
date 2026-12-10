import { expect, test } from "vitest";
import { pageCount } from "./paging";

test("pageCount counts full pages", () => {
  expect(pageCount(20, 10)).toBe(2);
});
