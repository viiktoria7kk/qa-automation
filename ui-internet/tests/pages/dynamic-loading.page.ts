import { type Page, type Locator } from '@playwright/test';

export class DynamicLoadingPage {
  readonly result: Locator;
  readonly spinner: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#finish');
    this.spinner = page.locator('#loading');
  }

  async open(): Promise<void> {
    await this.page.goto('/dynamic_loading/2');
  }

  async start(): Promise<void> {
    await this.page.getByRole('button', { name: 'Start' }).click();
  }
}
