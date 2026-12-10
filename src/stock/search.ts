import type { Item } from "./types";

/** The items whose name holds `text`, whatever its case. */
export function searchItems(items: Item[], text: string): Item[] {
  return items.filter((item) => item.name.toLowerCase().includes(text.toLowerCase()));
}
