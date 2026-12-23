import { test, expect, type Page } from '@playwright/test';

test.describe('Нескінченне прокручування', () => {
  // Абзаци не мають ролі чи тестового атрибута; клас jscroll-added
  // додає сама бібліотека прокручування
  const paragraphs = (page: Page) => page.locator('.jscroll-added');

  test.beforeEach(async ({ page }) => {
    await page.goto('/infinite_scroll');
    await expect(paragraphs(page).first()).toBeAttached();
  });

  test('прокручування збільшує кількість абзаців щонайменше втричі', async ({
    page,
  }) => {
    const initial = await paragraphs(page).count();

    await expect(async () => {
      await page.mouse.wheel(0, 5_000);
      expect(await paragraphs(page).count()).toBeGreaterThanOrEqual(
        initial * 3,
      );
    }).toPass({ timeout: 30_000 });
  });

  test('прокручування додає новий абзац, а попередні лишаються', async ({
    page,
  }) => {
    const first = paragraphs(page).first();
    const text = await first.innerText();
    const initial = await paragraphs(page).count();

    await paragraphs(page).last().scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 5_000);

    await expect(paragraphs(page).nth(initial)).not.toBeEmpty();
    await expect(first).toContainText(text.trim().slice(0, 40));
  });
});
