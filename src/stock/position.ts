import type { Item } from "./types";

/** Where `sku` is in `items`, or -1 when it is not there. */
export function positionOf(items: Item[], sku: string): number {
  return items.findIndex((item) => item.sku === sku);
}
