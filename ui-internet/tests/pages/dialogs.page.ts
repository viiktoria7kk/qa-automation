import { type Page, type Locator } from '@playwright/test';

export class DialogsPage {
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#result');
  }

  async open(): Promise<void> {
    await this.page.goto('/javascript_alerts');
  }

  async trigger(kind: 'Alert' | 'Confirm' | 'Prompt'): Promise<void> {
    await this.page
      .getByRole('button', { name: `Click for JS ${kind}` })
      .click();
  }
}
