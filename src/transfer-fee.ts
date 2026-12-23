export function calcTransferFee(amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0)
    throw new Error('INVALID_AMOUNT');
  return amount * 0.01;
}
