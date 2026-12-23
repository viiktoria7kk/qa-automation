import { type Page, type Locator } from '@playwright/test';
import { CartItem } from '../components/cart-item.component';
import { Header } from '../components/header.component';

export class CartPage {
  readonly header: Header;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly footer: Locator;
  readonly checkoutButton: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.items = page.locator('[data-test="inventory-item"]');
    this.itemNames = this.items.locator('[data-test="inventory-item-name"]');
    this.footer = page.locator('[data-test="footer"]');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueButton = page.getByRole('button', {
      name: 'Continue Shopping',
    });
  }

  item(name: string): CartItem {
    return new CartItem(this.items.filter({ hasText: name }));
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueButton.click();
  }
}
