import { test, expect } from './fixtures';

test.describe('Нескінченне прокручування', () => {
  test.beforeEach(async ({ infiniteScrollPage }) => {
    await expect(infiniteScrollPage.paragraphs.first()).toBeAttached();
  });

  test('прокручування збільшує кількість абзаців щонайменше втричі', async ({
    infiniteScrollPage,
  }) => {
    const initial = await infiniteScrollPage.paragraphs.count();
    await expect(async () => {
      await infiniteScrollPage.scrollDown();
      expect(
        await infiniteScrollPage.paragraphs.count(),
      ).toBeGreaterThanOrEqual(initial * 3);
    }).toPass({ timeout: 30_000 });
  });

  test('прокручування додає новий абзац, а попередні лишаються', async ({
    infiniteScrollPage,
  }) => {
    const { paragraphs } = infiniteScrollPage;
    const text = await paragraphs.first().innerText();
    const initial = await paragraphs.count();

    // Стенд може пропустити одне прокручування, поки вантажиться попередній
    // абзац, тому дія повторюється разом із перевіркою
    await expect(async () => {
      await infiniteScrollPage.scrollDown();
      expect(await paragraphs.count()).toBeGreaterThan(initial);
    }).toPass({ timeout: 30_000 });
    await expect(paragraphs.first()).toContainText(text.trim().slice(0, 40));
  });
});
