import { expect, test } from "vitest";
import { aislesOf } from "./aisles";
import { averageCount } from "./average";
import { describeItem } from "./describe";
import { lowItems } from "./low";
import { move } from "./move";
import { rename } from "./rename";
import { restock } from "./restock";
import { searchItems } from "./search";
import { topItems } from "./top";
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

test("describeItem describes an item in the first position", () => {
  expect(describeItem(items, "a")).toBe("Bolt, aisle 1");
});

test("describeItem says Unknown item for a missing sku", () => {
  expect(describeItem(items, "zzz")).toBe("Unknown item");
});

test("rename changes an item in the first position", () => {
  expect(rename(items, "a", "Hex bolt")[0]?.name).toBe("Hex bolt");
});

test("rename leaves items alone for a missing sku", () => {
  expect(rename(items, "zzz", "Hex bolt")).toEqual(items);
});

test("move moves an item in the first position", () => {
  expect(move(items, "a", 7)[0]?.aisle).toBe(7);
});

test("move leaves items alone for a missing sku", () => {
  expect(move(items, "zzz", 7)).toEqual(items);
});

test("restock adds to an item in the first position", () => {
  expect(restock(items, "a", 5)[0]?.count).toBe(14);
});

test("restock leaves items alone for a missing sku", () => {
  expect(restock(items, "zzz", 5)).toEqual(items);
});

test("topItems returns the n items with the most left", () => {
  expect(topItems(items, 2).map((item) => item.sku)).toEqual(["a", "b"]);
});

test("topItems returns nothing for n of 0", () => {
  expect(topItems(items, 0)).toEqual([]);
});

test("averageCount is 0 when there are no items", () => {
  expect(averageCount([])).toBe(0);
});

test("lowItems keeps items exactly at the threshold", () => {
  expect(lowItems(items, 2).map((item) => item.name)).toEqual(["Nut"]);
});

test("aislesOf sorts aisles by number", () => {
  const spread: Item[] = [
    { sku: "c", name: "Washer", count: 4, aisle: 10 },
    { sku: "d", name: "Screw", count: 1, aisle: 2 },
  ];

  expect(aislesOf(spread)).toEqual([2, 10]);
});
