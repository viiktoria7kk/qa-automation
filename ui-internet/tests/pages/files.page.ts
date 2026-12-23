import { type Download, type Locator, type Page } from '@playwright/test';

export class FilesPage {
  readonly uploaded: Locator;
  private readonly input: Locator;
  private readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.uploaded = page.locator('#uploaded-files');
    this.input = page.locator('#file-upload');
    this.submit = page.locator('#file-submit');
  }

  async open(): Promise<void> {
    await this.page.goto('/upload');
  }

  async upload(file: Parameters<Locator['setInputFiles']>[0]): Promise<void> {
    await this.input.setInputFiles(file);
    await this.submit.click();
  }

  async download(name: string): Promise<Download> {
    await this.page.goto('/download');
    // Очікування створюється до натискання, тому тут немає await
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByRole('link', { name }).click();
    return downloadPromise;
  }
}
