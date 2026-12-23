import { describe, expect, it } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount';

type RateCase = { id: number; tier: Tier; subtotal: number; expected: number };
type PromoCase = RateCase & { promo: number };

describe('calcDiscountRate', () => {
  describe('рівні та межа subtotal (promo не передано)', () => {
    it.each<RateCase>([
      { id: 1, tier: 'basic', subtotal: 1000, expected: 0 },
      { id: 2, tier: 'silver', subtotal: 1000, expected: 0.05 },
      { id: 3, tier: 'gold', subtotal: 1000, expected: 0.1 },
      { id: 4, tier: 'basic', subtotal: 1999, expected: 0 },
      { id: 5, tier: 'basic', subtotal: 2000, expected: 0.05 },
      { id: 6, tier: 'basic', subtotal: 2001, expected: 0.05 },
      { id: 7, tier: 'silver', subtotal: 1999, expected: 0.05 },
      { id: 8, tier: 'silver', subtotal: 2000, expected: 0.1 },
      { id: 9, tier: 'silver', subtotal: 2001, expected: 0.1 },
      { id: 10, tier: 'gold', subtotal: 1999, expected: 0.1 },
      { id: 11, tier: 'gold', subtotal: 2000, expected: 0.15 },
      { id: 12, tier: 'gold', subtotal: 2001, expected: 0.15 },
    ])(
      '#$id: $tier, subtotal $subtotal → $expected',
      ({ tier, subtotal, expected }) => {
        expect(calcDiscountRate(tier, subtotal)).toBeCloseTo(expected, 10);
      },
    );
  });

  describe('promo та ліміт 0.25', () => {
    it.each<PromoCase>([
      { id: 13, tier: 'silver', subtotal: 1000, promo: 0.03, expected: 0.08 },
      { id: 14, tier: 'gold', subtotal: 2001, promo: 0.09, expected: 0.24 },
      { id: 15, tier: 'gold', subtotal: 2001, promo: 0.1, expected: 0.25 },
      { id: 16, tier: 'gold', subtotal: 2001, promo: 0.15, expected: 0.25 },
      { id: 17, tier: 'basic', subtotal: 1000, promo: 0.24, expected: 0.24 },
      { id: 18, tier: 'basic', subtotal: 1000, promo: 0.25, expected: 0.25 },
      { id: 19, tier: 'basic', subtotal: 1000, promo: 0.3, expected: 0.25 },
    ])(
      '#$id: $tier, subtotal $subtotal, promo $promo → $expected',
      ({ tier, subtotal, promo, expected }) => {
        expect(calcDiscountRate(tier, subtotal, promo)).toBeCloseTo(
          expected,
          10,
        );
      },
    );
  });

  describe('валідація promo', () => {
    it.each<{ id: number; tier: Tier; subtotal: number; promo: number }>([
      { id: 20, tier: 'basic', subtotal: 1000, promo: -0.01 },
      { id: 21, tier: 'gold', subtotal: 2001, promo: -0.01 },
    ])(
      '#$id: $tier, subtotal $subtotal, promo $promo → INVALID_PROMO',
      ({ tier, subtotal, promo }) => {
        expect(() => calcDiscountRate(tier, subtotal, promo)).toThrow(
          'INVALID_PROMO',
        );
      },
    );

    it('#22: promo 0 допустимий і не змінює ставку', () => {
      expect(calcDiscountRate('silver', 1000, 0)).toBeCloseTo(0.05, 10);
    });
  });
});
