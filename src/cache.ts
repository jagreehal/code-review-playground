type Entry<T> = { value: T; expiresAt: number };

/** A cache whose entries last `ttlSeconds`. `now` returns milliseconds. */
export function createCache<T>(ttlSeconds: number, now: () => number = Date.now) {
  const entries = new Map<string, Entry<T>>();

  return {
    /** The cached value, or undefined when it is missing or has expired. */
    get(key: string): T | undefined {
      const entry = entries.get(key);

      return entry && entry.expiresAt > now() ? entry.value : undefined;
    },
    /** Stores a value and returns nothing. */
    set(key: string, value: T): void {
      entries.set(key, { value, expiresAt: now() + ttlSeconds });
    },
  };
}

/** Wraps `load` so each key loads once while its entry lasts. Returns the loaded value. */
export function cached<T>(load: (key: string) => Promise<T>, ttlSeconds: number, now?: () => number): (key: string) => Promise<T> {
  const cache = createCache<T>(ttlSeconds, now);

  return async (key) => {
    const hit = cache.get(key);

    if (hit) return hit;
    const value = await load(key);

    cache.set(key, value);

    return value;
  };
}
