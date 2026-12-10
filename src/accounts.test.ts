import { expect, test } from "vitest";
import { purgeInactive } from "./accounts";

test("purgeInactive on no accounts deletes none", () => {
  expect(purgeInactive(new Map(), 10)).toBe(0);
});
