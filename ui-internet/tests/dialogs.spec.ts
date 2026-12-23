import { test, expect } from './fixtures';

test.describe('Діалоги JavaScript', () => {
  test('просте повідомлення', async ({ page, dialogsPage }) => {
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });

    await dialogsPage.trigger('Alert');

    await expect(dialogsPage.result).toHaveText(
      'You successfully clicked an alert',
    );
  });

  test('скасування підтвердження', async ({ page, dialogsPage }) => {
    page.once('dialog', (dialog) => dialog.dismiss());

    await dialogsPage.trigger('Confirm');

    await expect(dialogsPage.result).toHaveText('You clicked: Cancel');
  });

  test('введення значення у запиті', async ({ page, dialogsPage }) => {
    page.once('dialog', (dialog) => dialog.accept('Тестове значення'));

    await dialogsPage.trigger('Prompt');

    await expect(dialogsPage.result).toHaveText(
      'You entered: Тестове значення',
    );
  });
});
