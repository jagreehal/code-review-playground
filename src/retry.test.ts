import { expect, test } from "vitest";
import { retry } from "./retry";

test("a success needs one call", async () => {
  let calls = 0;

  const work = async () => ++calls;

  expect(await retry(work, 3)).toBe(1);
  expect(calls).toBe(1);
});

test("a failing attempt is retried until one succeeds", async () => {
  let calls = 0;

  const work = async () => {
    calls++;
    if (calls < 3) {
      throw new Error(`boom ${calls}`);
    }
    return calls;
  };

  expect(await retry(work, 3)).toBe(3);
  expect(calls).toBe(3);
});

test("every attempt failing throws the last error after attempts calls", async () => {
  let calls = 0;

  const work = async () => {
    calls++;
    throw new Error(`boom ${calls}`);
  };

  await expect(retry(work, 3)).rejects.toThrow("boom 3");
  expect(calls).toBe(3);
});

test("a count below one calls work no times", async () => {
  let calls = 0;

  const work = async () => ++calls;

  await expect(retry(work, 0)).rejects.toThrow(RangeError);
  expect(calls).toBe(0);
});
