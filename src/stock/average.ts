import type { Item } from "./types";

/** The mean count per item. 0 when there are no items. */
export function averageCount(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.count, 0) / items.length;
}
