import { type Page, type Locator } from '@playwright/test';

export class InfiniteScrollPage {
  readonly paragraphs: Locator;

  constructor(private readonly page: Page) {
    this.paragraphs = page.locator('.jscroll-added');
  }

  async open(): Promise<void> {
    await this.page.goto('/infinite_scroll');
  }

  async scrollDown(): Promise<void> {
    await this.paragraphs.last().scrollIntoViewIfNeeded();
    await this.page.mouse.wheel(0, 5_000);
  }
}
