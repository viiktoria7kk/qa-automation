import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from './msw/server';
import { HttpPromoApi } from '../src/promo-api';
import { PromoService } from '../src/promo-service';
import { InMemoryRejectedCodes } from './fakes/in-memory-rejected-codes';

const PROMO_URL = 'https://api.example.com/promo/:code';
const api = new HttpPromoApi('https://api.example.com');

describe('HttpPromoApi', () => {
  it('повертає результат перевірки й передає код в адресі', async () => {
    let requested: unknown;
    server.use(
      http.get(PROMO_URL, ({ params }) => {
        requested = params.code;
        return HttpResponse.json({ valid: true, discount: 0.15 });
      }),
    );
    await expect(api.check('SAVE15')).resolves.toEqual({
      valid: true,
      discount: 0.15,
    });
    expect(requested).toBe('SAVE15');
  });

  it.each([404, 500, 503])(
    'відхиляє відповідь зі статусом %i',
    async (status) => {
      server.use(http.get(PROMO_URL, () => new HttpResponse(null, { status })));
      await expect(api.check('SAVE15')).rejects.toThrow('PROMO_UNAVAILABLE');
    },
  );

  it.each([
    { name: 'знижка рядком', body: { valid: true, discount: '0.15' } },
    { name: 'немає поля valid', body: { discount: 0.15 } },
    { name: 'порожнє тіло null', body: null },
  ])('відхиляє некоректний формат: $name', async ({ body }) => {
    server.use(http.get(PROMO_URL, () => HttpResponse.json(body)));
    await expect(api.check('SAVE15')).rejects.toThrow('INVALID_PROMO_FORMAT');
  });

  it('разом із сервісом надсилає лише один запит на недійсний код', async () => {
    let requests = 0;
    server.use(
      http.get(PROMO_URL, () => {
        requests += 1;
        return HttpResponse.json({ valid: false, discount: 0 });
      }),
    );
    const service = new PromoService(api, new InMemoryRejectedCodes());
    await service.check('WRONG');
    await service.check('WRONG');
    expect(requests).toBe(1);
  });
});
