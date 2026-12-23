import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test.describe('Перехід до огляду замовлення', () => {
  test('заповнена форма покупця відкриває сторінку огляду', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await checkoutPage.fillCustomer(makeCustomer());

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.error).toHaveCount(0);
  });

  test('огляд містить саме додані товари та їхню суму', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());

    await expect(checkoutPage.overviewItems).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
    // 29.99 + 9.99
    await expect(checkoutPage.subtotal).toHaveText('Item total: $39.98');
  });
});
