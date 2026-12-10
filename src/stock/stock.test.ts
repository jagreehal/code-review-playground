import { expect, test } from "vitest";
import { rename } from "./rename";
import { searchItems } from "./search";
import type { Item } from "./types";

const items: Item[] = [
  { sku: "a", name: "Bolt", count: 9, aisle: 1 },
  { sku: "b", name: "Nut", count: 2, aisle: 2 },
];

test("rename changes one item", () => {
  expect(rename(items, "b", "Hex nut")[1]?.name).toBe("Hex nut");
});

test("searchItems ignores case", () => {
  expect(searchItems(items, "BOLT")).toHaveLength(1);
});
