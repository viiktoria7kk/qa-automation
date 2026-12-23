import { test, expect } from './fixtures';

test.describe('Візуальна регресія', { tag: '@visual' }, () => {
  test('сторінка каталогу', async ({ inventoryPage, page }) => {
    await expect(inventoryPage.cards).toHaveCount(6);
    await expect(page).toHaveScreenshot('inventory.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });
  });

  test('кошик із замаскованим нижнім колонтитулом', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.header.openCart();
    await expect(cartPage.items).toHaveCount(1);
    await expect(page).toHaveScreenshot('cart.png', {
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
      // рік у колонтитулі змінюється без участі розробників
      mask: [cartPage.footer],
    });
  });
});
