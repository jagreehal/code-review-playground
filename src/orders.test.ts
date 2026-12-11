import { expect, test } from "vitest";
import { ordersPage } from "./orders";

test("a page holds ten orders", () => {
  const orders = Array.from({ length: 35 }, (_, i) => ({ id: i + 1 }));

  expect(ordersPage(orders, 1)).toHaveLength(10);
});
