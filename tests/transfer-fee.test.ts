import { it, expect } from 'vitest';
import { calcTransferFee } from '../src/transfer-fee';

it.each([0, -1, NaN])('відхиляє суму переказу %s', (amount) => {
  expect(() => calcTransferFee(amount)).toThrow('INVALID_AMOUNT');
});
