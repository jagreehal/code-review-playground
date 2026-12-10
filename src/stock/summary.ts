import { aislesOf } from "./aisles";
import { averageCount } from "./average";
import { lowItems } from "./low";
import { topItems } from "./top";
import type { Item } from "./types";

export type Summary = { aisles: number[]; average: number; low: string[]; top: string[] };

/** What the stock page shows: the aisles in use, the mean count, the names at 5 or fewer, and the 3 with the most left. */
export function summarize(items: Item[]): Summary {
  return {
    aisles: aislesOf(items),
    average: averageCount(items),
    low: lowItems(items, 5).map((item) => item.name),
    top: topItems(items, 3).map((item) => item.name),
  };
}
