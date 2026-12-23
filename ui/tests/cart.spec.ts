import { test, expect } from './fixtures';

test.describe('Сторінка кошика', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
  });

  test('позиція показує назву, ціну й кількість товару', async ({
    cartPage,
  }) => {
    const item = cartPage.item('Sauce Labs Bike Light');
    await expect(item.name).toHaveText('Sauce Labs Bike Light');
    await expect(item.price).toHaveText('$9.99');
    await expect(item.quantity).toHaveText('1');
  });

  test('видалення за назвою прибирає лише вибрану позицію', async ({
    cartPage,
  }) => {
    await cartPage.item('Sauce Labs Bike Light').remove();

    await expect(cartPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Onesie',
    ]);
    await expect(cartPage.header.cartBadge).toHaveText('2');
  });
});
