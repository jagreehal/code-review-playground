import { expect, test } from "vitest";
import { ordersPage } from "./orders";

test("a page holds ten orders", () => {
  const orders = Array.from({ length: 35 }, (_, i) => ({ id: i + 1 }));

  expect(ordersPage(orders, 1)).toHaveLength(10);
});

test("pages are counted from 1", () => {
  const orders = Array.from({ length: 35 }, (_, i) => ({ id: i + 1 }));

  expect(ordersPage(orders, 1).map((o) => o.id)).toEqual([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
  expect(ordersPage(orders, 2).map((o) => o.id)).toEqual([
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  ]);
  expect(ordersPage(orders, 4).map((o) => o.id)).toEqual([
    31, 32, 33, 34, 35,
  ]);
});
