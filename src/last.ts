/** The last `n` items, in order. None when `n` is 0. */
export function lastItems<T>(items: T[], n: number): T[] {
  return n <= 0 || Number.isNaN(n) ? [] : items.slice(-n);
}

/** The item before `index`, or undefined for the first. */
export function before<T>(items: T[], index: number): T | undefined {
  return items[index - 1];
}
