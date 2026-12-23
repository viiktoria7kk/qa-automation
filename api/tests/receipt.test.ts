import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';
import { login, makeOrderPayload } from './helpers';
import { expectSchema } from './schema';
import { receiptSchema } from './schemas/receipt.schema';

function parseReceipt(text: string): Record<string, string> {
  return Object.fromEntries(
    text
      .split('\n')
      .filter((line) => line.includes(': '))
      .map((line) => {
        const at = line.indexOf(': ');
        return [line.slice(0, at), line.slice(at + 2)];
      }),
  );
}

describe('GET /orders/:id/receipt', () => {
  let app: ReturnType<typeof createApp>;
  let alice: string; // gold
  let bob: string; // basic

  beforeEach(async () => {
    app = createApp();
    alice = await login(app, 'alice@example.com');
    bob = await login(app, 'bob@example.com');
  });

  const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

  async function createOrder(token: string, items?: unknown): Promise<string> {
    const res = await request(app)
      .post('/orders')
      .set(bearer(token))
      .send(items ? { items } : makeOrderPayload());
    if (res.status !== 201) throw new Error(`create failed: ${res.status}`);
    return res.body.id;
  }

  it('віддає чек як текстовий файл', async () => {
    const id = await createOrder(bob);
    const res = await request(app)
      .get(`/orders/${id}/receipt`)
      .set(bearer(bob));

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toBe('text/plain; charset=utf-8');
    expect(res.headers['content-disposition']).toBe(
      `attachment; filename="receipt-${id}.txt"`,
    );
  });

  it('структура чека відповідає контракту', async () => {
    const id = await createOrder(bob);
    const res = await request(app)
      .get(`/orders/${id}/receipt`)
      .set(bearer(bob));

    const receipt = parseReceipt(res.text);
    expectSchema(receipt, receiptSchema);
    expect(receipt['Замовлення']).toBe(id);
  });

  it.each([
    {
      name: 'без знижки, з доставкою',
      user: 'bob',
      items: [{ sku: 'SKU-A', price: 500, qty: 1 }],
      line: 'SKU-A x 1 = 500.00 грн',
      sums: ['500.00 грн', '0.00 грн', '60.00 грн', '560.00 грн'],
    },
    {
      name: 'знижка gold, безкоштовна доставка',
      user: 'alice',
      items: [{ sku: 'SKU-B', price: 600, qty: 2 }],
      line: 'SKU-B x 2 = 1200.00 грн',
      sums: ['1200.00 грн', '120.00 грн', '0.00 грн', '1080.00 грн'],
    },
  ])('показує суми: $name', async ({ user, items, line, sums }) => {
    const token = user === 'alice' ? alice : bob;
    const id = await createOrder(token, items);
    const res = await request(app)
      .get(`/orders/${id}/receipt`)
      .set(bearer(token));

    const r = parseReceipt(res.text);
    expect(res.text).toContain(line);
    expect([r['Сума'], r['Знижка'], r['Доставка'], r['До сплати']]).toEqual(
      sums,
    );
  });

  it.each(['pdf', 'TXT', ''])('відхиляє формат «%s»', async (format) => {
    const id = await createOrder(bob);
    const res = await request(app)
      .get(`/orders/${id}/receipt`)
      .query({ format })
      .set(bearer(bob));

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ code: 'UNSUPPORTED_FORMAT' });
  });

  it.each([
    { name: 'без токена', headers: {} },
    { name: 'з підробленим токеном', headers: bearer('invalid-token') },
  ])('$name повертає 401', async ({ headers }) => {
    const id = await createOrder(bob);
    const res = await request(app).get(`/orders/${id}/receipt`).set(headers);
    expect(res.status).toBe(401);
  });

  it('чек чужого замовлення повертає 404', async () => {
    const id = await createOrder(alice);
    const res = await request(app)
      .get(`/orders/${id}/receipt`)
      .set(bearer(bob));
    expect(res.status).toBe(404);
    expect(res.text).not.toContain('ЧЕК');
  });

  it('перегляд чека не змінює замовлення, а після видалення чека немає', async () => {
    const id = await createOrder(bob);
    const url = `/orders/${id}`;
    const before = await request(app).get(url).set(bearer(bob));
    await request(app).get(`${url}/receipt`).set(bearer(bob));
    const after = await request(app).get(url).set(bearer(bob));
    expect(after.body).toEqual(before.body);

    await request(app).delete(url).set(bearer(bob));
    const gone = await request(app).get(`${url}/receipt`).set(bearer(bob));
    expect(gone.status).toBe(404);
  });
});
