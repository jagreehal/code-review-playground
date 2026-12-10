import { positionOf } from "./position";
import type { Item } from "./types";

/** `items` with `amount` more of `sku`. Unchanged when `sku` is not there. */
export function restock(items: Item[], sku: string, amount: number): Item[] {
  const at = positionOf(items, sku);

  if (at === -1) return items;

  return items.map((item, index) => (index === at ? { ...item, count: item.count + amount } : item));
}
