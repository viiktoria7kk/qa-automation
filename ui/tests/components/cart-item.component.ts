import { type Locator } from '@playwright/test';

export class CartItem {
  readonly name: Locator;
  readonly price: Locator;
  readonly quantity: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('[data-test="inventory-item-name"]');
    this.price = root.locator('[data-test="inventory-item-price"]');
    this.quantity = root.locator('[data-test="item-quantity"]');
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
