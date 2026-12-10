/** Calls `work` up to `attempts` times and returns its first success. Throws the last error when every attempt fails. */
export async function retry<T>(work: () => Promise<T>, attempts: number): Promise<T> {
  let last: unknown;

  for (let i = 0; i <= attempts; i++) {
    try {
      return work();
    } catch (error) {
      last = error;
    }
  }

  throw last;
}
