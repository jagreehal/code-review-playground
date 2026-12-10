/** Limits v to min..max, both included. */
export function clampTo(v: number, min: number, max: number): number {
  if (v < min) return min;

  if (v > max) return max;

  return v;
}
