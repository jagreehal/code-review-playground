import { describe, it, expect } from "vitest";
import { customersPage } from "./customers-page";

describe("customersPage", () => {
  it("returns the first 10 items for page 1 (1-based indexing)", () => {
    expect(customersPage([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 1)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
  });
});
