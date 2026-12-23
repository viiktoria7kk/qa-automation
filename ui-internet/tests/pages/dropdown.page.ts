import { type Page, type Locator } from '@playwright/test';

export class DropdownPage {
  readonly select: Locator;
  readonly selected: Locator;

  constructor(private readonly page: Page) {
    this.select = page.locator('#dropdown');
    this.selected = page.locator('#dropdown option:checked');
  }

  async open(): Promise<void> {
    await this.page.goto('/dropdown');
  }

  async choose(value: string): Promise<void> {
    await this.select.selectOption(value);
  }
}
