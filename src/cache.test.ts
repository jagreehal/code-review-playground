import { expect, test } from "vitest";
import { createCache } from "./cache";

test("a value is there right after it is set", () => {
  const cache = createCache<string>(60, () => 0);

  cache.set("a", "one");
  expect(cache.get("a")).toBe("one");
});
