import { type Page, type Locator } from '@playwright/test';

export class WindowsPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('h3');
  }

  async open(): Promise<void> {
    await this.page.goto('/windows');
  }

  async openNewWindow(): Promise<WindowsPage> {
    const pagePromise = this.page.context().waitForEvent('page');
    await this.page.getByRole('link', { name: 'Click Here' }).click();
    return new WindowsPage(await pagePromise);
  }
}
