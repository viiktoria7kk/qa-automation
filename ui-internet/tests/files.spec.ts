import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';

test.describe('Файлові операції', () => {
  test('вивантаження файлу на сервер', async ({ page }) => {
    await page.goto('/upload');

    const filePath = path.join(__dirname, 'files', 'upload-sample.txt');
    await page.locator('#file-upload').setInputFiles(filePath);
    await page.locator('#file-submit').click();

    await expect(page.locator('#uploaded-files')).toHaveText(
      'upload-sample.txt',
    );
  });

  test('завантаження файлу зі сторінки', async ({ page }) => {
    // Стенд публічний, перелік файлів змінюється, тож тест готує власний файл
    const fileName = `qa-lab7-${randomUUID()}.txt`;
    const content = 'Вміст для перевірки завантаження';
    await page.goto('/upload');
    await page.locator('#file-upload').setInputFiles({
      name: fileName,
      mimeType: 'text/plain',
      buffer: Buffer.from(content),
    });
    await page.locator('#file-submit').click();
    await expect(page.locator('#uploaded-files')).toHaveText(fileName);

    await page.goto('/download');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name: fileName }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe(fileName);

    const target = path.join(
      test.info().outputDir,
      download.suggestedFilename(),
    );
    await download.saveAs(target);

    expect(fs.existsSync(target)).toBe(true);
    expect(fs.readFileSync(target, 'utf8')).toBe(content);
  });
});
