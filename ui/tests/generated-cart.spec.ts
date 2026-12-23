// Згенеровано асистентом за планом specs/cart.plan.md, прийнято після аудиту:
// локатори перенесено в CartPage, дубль сценарію 4 відхилено
import { test, expect } from './fixtures';

test.describe('Сторінка кошика: згенеровані сценарії', () => {
  // Сценарій 5
  test('кошик зберігає вміст і порядок після перезавантаження', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    const expectedNames = ['Sauce Labs Onesie', 'Sauce Labs Backpack'];

    // 1. Додати «Sauce Labs Onesie», потім «Sauce Labs Backpack»
    for (const name of expectedNames) {
      await inventoryPage.product(name).addToCart();
    }

    // 2. Відкрити кошик
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.itemNames).toHaveText(expectedNames);

    // 3. Перезавантажити сторінку
    await page.reload();

    await expect(cartPage.itemNames).toHaveText(expectedNames);
    await expect(cartPage.header.cartBadge).toHaveText('2');
  });

  // Сценарій 6
  test('«Continue Shopping» повертає до каталогу зі збереженим кошиком', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    // 1. Додати «Sauce Labs Backpack» і відкрити кошик
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.header.openCart();

    // 2. Натиснути «Continue Shopping»
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');

    // 3. Додати «Sauce Labs Bike Light»
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();

    // 4. Знову відкрити кошик
    await inventoryPage.header.openCart();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
    await expect(cartPage.header.cartBadge).toHaveText('2');
  });
});

test.describe('Сторінка кошика без входу', () => {
  // Стартовий стан: чистий контекст без збереженої сесії
  test.use({ storageState: { cookies: [], origins: [] } });

  // Сценарій 9
  test('неавторизований користувач не бачить кошика', async ({
    page,
    loginPage,
    cartPage,
  }) => {
    // 1. Відкрити /cart.html за прямою адресою
    await page.goto('/cart.html');

    await expect(loginPage.error).toHaveText(
      "Epic sadface: You can only access '/cart.html' when you are logged in.",
    );
    await expect(page).toHaveURL('/');
    await expect(cartPage.checkoutButton).toHaveCount(0);
  });
});
