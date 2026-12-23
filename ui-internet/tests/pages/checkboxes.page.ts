import { type Page, type Locator } from '@playwright/test';

export class CheckboxesPage {
  readonly boxes: Locator;

  constructor(private readonly page: Page) {
    this.boxes = page.locator('#checkboxes').getByRole('checkbox');
  }

  async open(): Promise<void> {
    await this.page.goto('/checkboxes');
  }
}
