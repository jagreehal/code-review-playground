import { expect, test } from 'vitest';
import { average } from './average';
import { last } from './last';

test('average is the mean, and 0 for none', () => {
  expect(average([1, 2, 6])).toBe(3);
  expect(average([])).toBe(0);
});

test('last is the final item, and undefined for none', () => {
  expect(last([1, 2, 3])).toBe(3);
  expect(last([])).toBeUndefined();
});
