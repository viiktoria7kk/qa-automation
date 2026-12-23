import { test, expect } from './fixtures';
import path from 'node:path';
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';

test.describe('Файлові операції', () => {
  test('вивантаження файлу на сервер', async ({ filesPage }) => {
    const filePath = path.join(__dirname, 'files', 'upload-sample.txt');
    await filesPage.upload(filePath);

    await expect(filesPage.uploaded).toHaveText('upload-sample.txt');
  });

  test('завантаження файлу зі сторінки', async ({ filesPage }) => {
    // Стенд публічний, перелік файлів змінюється, тож тест готує власний файл
    const fileName = `qa-lab7-${randomUUID()}.txt`;
    const content = 'Вміст для перевірки завантаження';
    await filesPage.upload({
      name: fileName,
      mimeType: 'text/plain',
      buffer: Buffer.from(content),
    });
    await expect(filesPage.uploaded).toHaveText(fileName);

    const download = await filesPage.download(fileName);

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
