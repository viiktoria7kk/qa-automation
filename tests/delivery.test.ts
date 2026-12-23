import { describe, it, expect } from 'vitest';
import { estimateDelivery, type Region } from '../src/order';

describe('estimateDelivery', () => {
  it.each([
    { region: 'local' as const, expected: 2 },
    { region: 'west' as const, expected: 3 },
    { region: 'center' as const, expected: 4 },
    { region: 'east' as const, expected: 5 },
  ])(
    'звичайна доставка в регіон $region триває $expected дн.',
    ({ region, expected }) => {
      expect(estimateDelivery(region)).toBe(expected);
    },
  );

  // Прискорення знімає 2 дні, але не менше ніж до 1 дня.
  // Поріг спрацювання обмеження – 3 дні, тому перевіряються 2, 3 і 4.
  it.each([
    { region: 'local' as const, base: 2, expected: 1 },
    { region: 'west' as const, base: 3, expected: 1 },
    { region: 'center' as const, base: 4, expected: 2 },
    { region: 'east' as const, base: 5, expected: 3 },
  ])(
    'прискорення скорочує $base дн. до $expected ($region)',
    ({ region, expected }) => {
      expect(estimateDelivery(region, true)).toBe(expected);
    },
  );

  it.each(['north', '', 'toString'])(
    'відхиляє невідомий регіон «%s»',
    (region) => {
      expect(() => estimateDelivery(region as Region)).toThrow(
        'UNKNOWN_REGION',
      );
    },
  );
});
