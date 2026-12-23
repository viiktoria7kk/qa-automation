import type { PromoApi, PromoResult } from './promo-service';

export class HttpPromoApi implements PromoApi {
  constructor(private baseUrl: string) {}

  async check(code: string): Promise<PromoResult> {
    const response = await fetch(
      `${this.baseUrl}/promo/${encodeURIComponent(code)}`,
    );
    if (!response.ok) throw new Error('PROMO_UNAVAILABLE');

    const data = await response.json();
    if (typeof data?.valid !== 'boolean' || typeof data.discount !== 'number') {
      throw new Error('INVALID_PROMO_FORMAT');
    }
    return { valid: data.valid, discount: data.discount };
  }
}
