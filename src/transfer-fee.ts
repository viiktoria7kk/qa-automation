const FEE_RATE = 0.01;
const MIN_FEE = 5;
const MAX_FEE = 150;
const CHECK_REQUIRED_ABOVE = 50_000;

const round2 = (n: number): number => Math.round(n * 100) / 100;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

function assertTransferAllowed(amount: number): void {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error('INVALID_AMOUNT');
  }
  if (amount > CHECK_REQUIRED_ABOVE) {
    throw new Error('ADDITIONAL_CHECK_REQUIRED');
  }
}

export function calcTransferFee(amount: number): number {
  assertTransferAllowed(amount);
  return round2(clamp(amount * FEE_RATE, MIN_FEE, MAX_FEE));
}
