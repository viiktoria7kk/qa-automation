import { type Page, type Locator } from '@playwright/test';

export class SliderPage {
  readonly value: Locator;
  private readonly slider: Locator;

  constructor(private readonly page: Page) {
    this.value = page.locator('#range');
    this.slider = page.getByRole('slider');
  }

  async open(): Promise<void> {
    await this.page.goto('/horizontal_slider');
  }

  async increase(steps: number): Promise<void> {
    // focus(), а не click(): натискання влучає в середину повзунка
    // й одразу змінює значення з 0 на 2.5
    await this.slider.focus();
    for (let i = 0; i < steps; i++) await this.slider.press('ArrowRight');
  }
}
