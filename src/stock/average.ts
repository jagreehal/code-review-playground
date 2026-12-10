import type { Item } from "./types";

/** The mean count per item. 0 when there are no items. */
export function averageCount(items: Item[]): number {
  if (items.length === 0) return 0;

  return items.reduce((sum, item) => sum + item.count, 0) / items.length;
}
