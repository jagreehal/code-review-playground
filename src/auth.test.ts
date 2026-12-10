import { expect, test } from "vitest";
import { canAdminister } from "./auth";

test("an active admin can administer", () => {
  expect(canAdminister({ role: "admin", suspended: false })).toBe(true);
});
