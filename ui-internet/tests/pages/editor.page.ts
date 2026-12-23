import { type Page, type Locator } from '@playwright/test';

export class EditorPage {
  readonly body: Locator;

  constructor(private readonly page: Page) {
    this.body = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  }

  async open(): Promise<void> {
    await this.page.goto('/iframe');
  }

  async replaceText(text: string): Promise<void> {
    await this.body.click();
    await this.page.keyboard.press('ControlOrMeta+A');
    await this.page.keyboard.type(text);
  }
}
