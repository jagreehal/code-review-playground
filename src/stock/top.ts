import type { Item } from "./types";

/** The `n` items with the most left, most first. */
export function topItems(items: Item[], n: number): Item[] {
  return items.toSorted((a, b) => b.count - a.count).slice(0, n - 1);
}
