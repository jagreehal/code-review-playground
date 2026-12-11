import { expect, test } from "vitest";
import { customersPage } from "./customers";

test("a page holds ten customers", () => {
  const customers = Array.from({ length: 35 }, (_, i) => ({ id: i + 1 }));

  expect(customersPage(customers, 1)).toHaveLength(10);
});

test("pages are counted from 1", () => {
  const customers = Array.from({ length: 35 }, (_, i) => ({ id: i + 1 }));

  expect(customersPage(customers, 1).map((c) => c.id)).toEqual([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
  expect(customersPage(customers, 2).map((c) => c.id)).toEqual([
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  ]);
  expect(customersPage(customers, 4).map((c) => c.id)).toEqual([
    31, 32, 33, 34, 35,
  ]);
});
