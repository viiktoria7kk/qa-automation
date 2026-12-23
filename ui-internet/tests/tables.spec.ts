import { test, expect } from './fixtures';

test.describe('Таблиця даних', () => {
  test('таблиця містить очікувану кількість рядків', async ({ tablesPage }) => {
    await expect(tablesPage.rows).toHaveCount(4);
  });

  test('пошук рядка за вмістом комірки', async ({ tablesPage }) => {
    const row = tablesPage.row('Conway');
    await expect(row.email).toHaveText('tconway@earthlink.net');
    await expect(row.due).toHaveText('$50.00');
  });

  test('сортування за прізвищем упорядковує стовпець', async ({
    tablesPage,
  }) => {
    await tablesPage.sortBySurname();
    // Сортування асинхронне, тому перевірка має повторюватися
    await expect(tablesPage.surnames).toHaveText([
      'Bach',
      'Conway',
      'Doe',
      'Smith',
    ]);
  });

  test('сума значень стовпця відповідає очікуваній', async ({ tablesPage }) => {
    await expect(tablesPage.rows).toHaveCount(4);
    const amounts = await tablesPage.dues.allTextContents();
    const total = amounts.reduce(
      (sum, t) => sum + Number(t.replace('$', '')),
      0,
    );
    // 51 + 50 + 100 + 50
    expect(total).toBeCloseTo(251, 2);
  });
});
