import type { Item } from "./types";

/** The items with `threshold` or fewer left. */
export function lowItems(items: Item[], threshold: number): Item[] {
  return items.filter((item) => item.count <= threshold);
}
