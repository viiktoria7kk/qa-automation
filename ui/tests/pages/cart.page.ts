import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.items = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
