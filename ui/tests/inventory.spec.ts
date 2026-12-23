import { test, expect } from './fixtures';

test('каталог містить сім товарів (навмисна помилка)', async ({ inventoryPage }) => {
  await expect(inventoryPage.cards).toHaveCount(7);
});

test(
  'додавання товару оновлює лічильник кошика',
  { tag: '@smoke' },
  async ({ inventoryPage }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  },
);

test('сортування за зростанням ціни', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('видалення товару очищає лічильник', async ({ inventoryPage }) => {
  const product = inventoryPage.product('Sauce Labs Bike Light');
  await product.addToCart();
  await expect(inventoryPage.header.cartBadge).toHaveText('1');

  await product.remove();
  await expect(inventoryPage.header.cartBadge).toHaveCount(0);
});
