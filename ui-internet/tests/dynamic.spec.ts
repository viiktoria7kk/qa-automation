import { test, expect } from './fixtures';

test('елемент з’являється після динамічного завантаження', async ({
  dynamicLoadingPage,
}) => {
  await dynamicLoadingPage.start();
  await expect(dynamicLoadingPage.result).toHaveText('Hello World!', {
    timeout: 15_000,
  });
  await expect(dynamicLoadingPage.spinner).toBeHidden();
});
