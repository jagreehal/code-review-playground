import { expect, test } from "vitest";
import { retry } from "./retry";

test("a success needs one call", async () => {
  let calls = 0;

  expect(await retry(async () => ++calls, 3)).toBe(1);
});
