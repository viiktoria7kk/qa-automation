import { type Page, type Locator } from '@playwright/test';

export class TablesPage {
  readonly rows: Locator;
  readonly surnames: Locator;
  readonly dues: Locator;
  private readonly surnameHeader: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.locator('#table1 tbody tr');
    this.surnames = page.locator('#table1 tbody td:first-child');
    this.dues = page.locator('#table1 tbody td:nth-child(4)');
    this.surnameHeader = page
      .locator('#table1 thead th')
      .filter({ hasText: 'Last Name' });
  }

  async open(): Promise<void> {
    await this.page.goto('/tables');
  }

  row(surname: string) {
    const cells = this.rows.filter({ hasText: surname }).locator('td');
    return { email: cells.nth(2), due: cells.nth(3) };
  }

  async sortBySurname(): Promise<void> {
    await this.surnameHeader.click();
  }
}
