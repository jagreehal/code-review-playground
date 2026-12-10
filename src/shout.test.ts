import { expect, test } from 'vitest';
import { shout } from './shout';

test('shout upper-cases every letter', () => {
  expect(shout('ada')).toBe('ADA');
  expect(shout('')).toBe('');
});
