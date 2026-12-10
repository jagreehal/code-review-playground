import { positionOf } from "./position";
import type { Item } from "./types";

/** Such as "Bolt, aisle 3". "Unknown item" when `sku` is not there. */
export function describeItem(items: Item[], sku: string): string {
  const at = positionOf(items, sku);

  if (at === -1) return "Unknown item";
  const item = items[at];

  return `${item.name}, aisle ${item.aisle}`;
}
