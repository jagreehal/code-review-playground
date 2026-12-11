import { expect, test } from "vitest";
import { customersPage } from "./customers";

test("a page holds ten customers", () => {
  const customers = Array.from({ length: 35 }, (_, i) => ({ id: i + 1 }));

  expect(customersPage(customers, 1)).toHaveLength(10);
});
