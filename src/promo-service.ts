export interface PromoResult {
  valid: boolean;
  discount: number;
}
export interface PromoApi {
  check(code: string): Promise<PromoResult>;
}
export interface RejectedCodes {
  has(code: string): Promise<boolean>;
  add(code: string): Promise<void>;
}

const REJECTED: PromoResult = { valid: false, discount: 0 };

export class PromoService {
  constructor(
    private api: PromoApi,
    private rejected: RejectedCodes,
  ) {}

  async check(rawCode: string): Promise<PromoResult> {
    const code = rawCode.trim().toUpperCase();
    if (code === '') throw new Error('EMPTY_CODE');
    if (await this.rejected.has(code)) return REJECTED;

    const result = await this.api.check(code);
    if (!result.valid) await this.rejected.add(code);
    return result;
  }
}
