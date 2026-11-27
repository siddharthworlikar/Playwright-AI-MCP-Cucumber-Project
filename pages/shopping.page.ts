import { expect } from '@playwright/test';
import { getBaseUrl } from '../utils/app-config';
import { normalizePath } from '../utils/url-utils';
import { BasePage } from './base.page';

export class ShoppingPage extends BasePage {
  async open(): Promise<void> {
    await this.page.goto(new URL('/shopping', getBaseUrl()).toString());
    await this.expectHeading('Products');
  }

  async expectPath(path: string): Promise<void> {
    const expectedUrl = new URL(normalizePath(path), getBaseUrl()).toString();
    await expect(this.page).toHaveURL(expectedUrl);
  }

  async expectHeading(name: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name, exact: true })).toBeVisible();
  }

  async expectProductCatalogVisible(): Promise<void> {
    const addToCartButtons = this.page.getByRole('button', { name: 'Add to Cart', exact: true });
    await expect(addToCartButtons.first()).toBeVisible();
    await expect(addToCartButtons).not.toHaveCount(0);
  }

  async addProductToCart(name: string): Promise<void> {
    const productCard = this.page.getByText(name, { exact: true }).locator('..');
    await expect(productCard).toBeVisible();
    await productCard.getByRole('button', { name: 'Add to Cart', exact: false }).click();
  }

  async openCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: /Checkout Items/ }).click();
  }
}
