import { positionOf } from "./position";
import type { Item } from "./types";

/** `items` with `sku` moved to `aisle`. Unchanged when `sku` is not there. */
export function move(items: Item[], sku: string, aisle: number): Item[] {
  const at = positionOf(items, sku);

  if (at === -1) return items;

  return items.map((item, index) => (index === at ? { ...item, aisle } : item));
}
