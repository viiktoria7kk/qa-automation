import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';
import names from './data/tricky-last-names.json';

for (const { value, reason } of names) {
  test(`прізвище: ${reason}`, async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

    if (value === '') {
      await expect(checkoutPage.error).toContainText(/Last Name is required/);
      await expect(page).toHaveURL(/checkout-step-one/);
    } else {
      await expect(page).toHaveURL(/checkout-step-two/);
    }
  });
}
