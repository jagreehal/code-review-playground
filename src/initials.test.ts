import { expect, test } from 'vitest';
import { initial } from './initials';

test('initial upper-cases the first letter', () => {
  expect(initial('ada')).toBe('A');
  expect(initial('')).toBe('');
});
