import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PromoService, type PromoApi } from '../src/promo-service';
import { InMemoryRejectedCodes } from './fakes/in-memory-rejected-codes';

describe('PromoService', () => {
  let api: PromoApi;
  let rejected: InMemoryRejectedCodes;
  let service: PromoService;

  beforeEach(() => {
    api = { check: vi.fn().mockResolvedValue({ valid: false, discount: 0 }) };
    rejected = new InMemoryRejectedCodes();
    service = new PromoService(api, rejected);
  });

  it('повертає знижку дійсного коду й не позначає його відхиленим', async () => {
    vi.mocked(api.check).mockResolvedValue({ valid: true, discount: 0.1 });

    await expect(service.check('SAVE10')).resolves.toEqual({
      valid: true,
      discount: 0.1,
    });
    expect(rejected.size).toBe(0);
  });

  it('запам’ятовує недійсний код', async () => {
    await service.check('WRONG');
    await expect(rejected.has('WRONG')).resolves.toBe(true);
  });

  // Перевірка взаємодії: результат обох викликів однаковий,
  // тож відсутність другого запиту інакше не побачити
  it('повторна перевірка недійсного коду не спричиняє запиту', async () => {
    await service.check('WRONG');
    const second = await service.check(' wrong ');

    expect(second).toEqual({ valid: false, discount: 0 });
    expect(api.check).toHaveBeenCalledTimes(1);
  });

  it('дійсний код перевіряється щоразу', async () => {
    vi.mocked(api.check).mockResolvedValue({ valid: true, discount: 0.1 });
    await service.check('SAVE10');
    await service.check('SAVE10');
    expect(api.check).toHaveBeenCalledTimes(2);
  });

  it('збій сервісу не робить код недійсним', async () => {
    vi.mocked(api.check)
      .mockRejectedValueOnce(new Error('PROMO_UNAVAILABLE'))
      .mockResolvedValueOnce({ valid: true, discount: 0.1 });

    await expect(service.check('SAVE10')).rejects.toThrow('PROMO_UNAVAILABLE');
    expect(rejected.size).toBe(0);
    await expect(service.check('SAVE10')).resolves.toMatchObject({
      valid: true,
    });
  });

  it('збій сховища не призводить до запиту', async () => {
    rejected.has = vi.fn().mockRejectedValue(new Error('STORE_UNAVAILABLE'));
    await expect(service.check('SAVE10')).rejects.toThrow('STORE_UNAVAILABLE');
    expect(api.check).not.toHaveBeenCalled();
  });

  it('відхиляє порожній код без звернення до сервісу', async () => {
    await expect(service.check('  ')).rejects.toThrow('EMPTY_CODE');
    expect(api.check).not.toHaveBeenCalled();
  });
});
