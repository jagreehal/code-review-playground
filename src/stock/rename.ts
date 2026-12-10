import { positionOf } from "./position";
import type { Item } from "./types";

/** `items` with `sku` renamed. Unchanged when `sku` is not there. */
export function rename(items: Item[], sku: string, name: string): Item[] {
  const at = positionOf(items, sku);

  if (at === -1) return items;

  return items.map((item, index) => (index === at ? { ...item, name } : item));
}
