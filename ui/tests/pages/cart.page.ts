import { type Page, type Locator } from '@playwright/test';
import { CartItem } from '../components/cart-item.component';
import { Header } from '../components/header.component';

export class CartPage {
  readonly header: Header;
  readonly items: Locator;
  readonly itemNames: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.items = page.locator('[data-test="inventory-item"]');
    this.itemNames = this.items.locator('[data-test="inventory-item-name"]');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  item(name: string): CartItem {
    return new CartItem(this.items.filter({ hasText: name }));
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
