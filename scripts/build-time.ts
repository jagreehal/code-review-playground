import { readFileSync } from "node:fs";

/** The mean duration in milliseconds, 0 for an empty list. */
export function mean(durations: number[]): number {
  return durations.reduce((n, d) => n + d, 0) / durations.length;
}

const durations: number[] = JSON.parse(readFileSync(process.argv[2]!, "utf8"));

console.log(`${mean(durations).toFixed(0)} ms`);
