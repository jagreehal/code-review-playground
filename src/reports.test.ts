import { expect, test } from "vitest";
import { firstReports, pageLabel } from "./reports";

test("firstReports returns a full first page of names", () => {
  const names = Array.from({ length: 25 }, (_, index) => `Report ${index + 1}`);

  expect(firstReports(names)).toEqual(names.slice(0, 10));
});

test("pageLabel counts a partial last page", () => {
  expect(pageLabel(2, 25, 10)).toBe("Page 2 of 3");
  expect(pageLabel(1, 20, 10)).toBe("Page 1 of 2");
});
