/** How many pages of `size` hold `total` items. 0 when there are none. */
export function pageCount(total: number, size: number): number {
  return Math.floor(total / size);
}

/** The items on `page`, counted from 1. */
export function pageOf<T>(items: T[], page: number, size: number): T[] {
  const start = (page - 1) * size;

  return items.slice(start, start + size - 1);
}
