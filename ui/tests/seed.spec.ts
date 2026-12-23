import { test, expect } from './fixtures';

// Початковий тест для агентів Playwright: каталог під автентифікованим користувачем
test('seed', async ({ inventoryPage }) => {
  await expect(inventoryPage.cards).toHaveCount(6);
});
