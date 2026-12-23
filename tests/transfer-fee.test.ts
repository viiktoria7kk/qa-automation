import { it, expect } from 'vitest';
import { calcTransferFee } from '../src/transfer-fee';

it.each([0, -1, NaN])('відхиляє суму переказу %s', (amount) => {
  expect(() => calcTransferFee(amount)).toThrow('INVALID_AMOUNT');
});

it.each([
  [1000, 10],
  [2000, 20],
])('комісія за %i грн становить %i грн', (amount, expected) => {
  expect(calcTransferFee(amount)).toBeCloseTo(expected, 2);
});

it.each([
  [1, 5],
  [499, 5],
  [500, 5],
  [501, 5.01],
])('мінімальна комісія: %d → %d', (amount, expected) => {
  expect(calcTransferFee(amount)).toBeCloseTo(expected, 2);
});

it.each([
  [14999, 149.99],
  [15000, 150],
  [15001, 150],
])('максимальна комісія: %d → %d', (amount, expected) => {
  expect(calcTransferFee(amount)).toBeCloseTo(expected, 2);
});
