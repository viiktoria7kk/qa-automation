import { test, expect } from './fixtures';

test('відкриття посилання в новій вкладці', async ({ windowsPage }) => {
  const opened = await windowsPage.openNewWindow();

  await expect(opened.heading).toHaveText('New Window');
  // Вихідна вкладка залишається доступною
  await expect(windowsPage.heading).toHaveText('Opening a new window');
});

test('введення тексту у вбудованому редакторі', async ({ editorPage }) => {
  await editorPage.replaceText('Текст, уведений автотестом');
  await expect(editorPage.body).toHaveText('Текст, уведений автотестом');
});
