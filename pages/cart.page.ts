import { expect } from '@playwright/test';
import { getBaseUrl } from '../utils/app-config';
import { BasePage } from './base.page';

export interface CartLineItem {
  product: string;
  'unit price': string;
  quantity: string;
  'line total': string;
}

export class CartPage extends BasePage {
  async open(): Promise<void> {
    await this.page.goto(new URL('/cart', getBaseUrl()).toString());
    await this.expectHeading();
  }

  async expectHeading(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: /Bill/ })).toBeVisible();
  }

  async expectEmptyState(): Promise<void> {
    await expect(this.page.getByText('Your cart is empty.', { exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Back to Shopping', exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Clear Cart', exact: true })).toHaveCount(0);
    await expect(this.page.getByRole('button', { name: 'Place Order', exact: true })).toHaveCount(0);
    await expect(this.page.getByText('Grand Total', { exact: true })).toHaveCount(0);
    await expect(this.page.getByText(/^x\d+$/)).toHaveCount(0);
    await expect(this.page.getByText(/^\$\d/)).toHaveCount(0);
  }

  async expectLineItems(items: CartLineItem[]): Promise<void> {
    if (items.length === 0) {
      throw new Error('Expected at least one Cart line item.');
    }

    for (const item of items) {
      const row = this.page.getByText(item.product, { exact: true }).locator('../..');
      await expect(row).toBeVisible();
      await expect(row.getByText(item['unit price'], { exact: true })).toBeVisible();
      await expect(row.getByText(item.quantity, { exact: true })).toBeVisible();
      await expect(row.getByText('Total:', { exact: true }).locator('..')).toContainText(item['line total']);
    }
  }

  async expectGrandTotal(amount: string): Promise<void> {
    const total = this.page
      .getByText('Grand Total', { exact: true })
      .locator('..')
      .getByText(amount, { exact: true });
    await expect(total).toBeVisible();
  }

  async expectCartActions(): Promise<void> {
    for (const name of ['Clear Cart', 'Back to Shopping', 'Place Order']) {
      const button = this.page.getByRole('button', { name, exact: true });
      await expect(button).toBeVisible();
      await expect(button).toBeEnabled();
    }
  }

  async expectPlaceOrderEnabled(): Promise<void> {
    const button = this.page.getByRole('button', { name: 'Place Order', exact: true });
    await expect(button).toBeVisible();
    await expect(button).toBeEnabled();
  }

  async clear(): Promise<void> {
    await this.page.getByRole('button', { name: 'Clear Cart', exact: true }).click();
  }

  async placeOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Place Order', exact: true }).click();
  }

  async expectOrderConfirmation(): Promise<void> {
    await expect(this.page.getByText('Order Placed Successfully!', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Thank you for your purchase.', { exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Place Order', exact: true })).toHaveCount(0);
    await expect(this.page.getByText('Grand Total', { exact: true })).toHaveCount(0);
  }

  async backToShopping(): Promise<void> {
    await this.page.getByRole('button', { name: 'Back to Shopping', exact: true }).click();
  }
}
