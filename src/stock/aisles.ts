import type { Item } from "./types";

/** Every aisle in use, once each, in number order. */
export function aislesOf(items: Item[]): number[] {
  return [...new Set(items.map((item) => item.aisle))].sort((a, b) => a - b);
}
