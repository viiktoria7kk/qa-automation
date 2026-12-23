import { test, expect } from './fixtures';
import { USERS } from './data/users';

test.describe('Вхід до системи', () => {
  // Збережений стан автентифікації цим тестам заважає
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test(
    'користувач із коректними даними потрапляє до каталогу',
    { tag: '@smoke' },
    async ({ page, loginPage }) => {
      const { username, password } = USERS.standard;
      await loginPage.loginAs(username, password);
      await expect(page).toHaveURL(/inventory\.html/);
    },
  );

  test('заблокований користувач отримує повідомлення про помилку', async ({
    page,
    loginPage,
  }) => {
    const { username, password } = USERS.locked;
    await loginPage.loginAs(username, password);
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не пропускають до системи', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAs('', '');
    await expect(loginPage.error).toContainText(/Username is required/i);
    await expect(page).not.toHaveURL(/inventory/);
  });
});
