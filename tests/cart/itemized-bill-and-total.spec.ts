import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/cart.page';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from './cart-test-helpers';

test.describe('Cart page core functionality', () => {
  test('Shows cart line items and calculates the grand total correctly', async ({ page }) => {
    // 1. Sign in, open Shopping, add one Apple and one Mango, and open Checkout Items.
    await signIn(page);
    const shoppingPage = new ShoppingPage(page);
    await shoppingPage.open();
    await shoppingPage.addProductToCart('Apple');
    await shoppingPage.addProductToCart('Mango');
    await shoppingPage.openCheckout();

    const cartPage = new CartPage(page);
    // Verify navigation to /cart and the Bill heading.
    await expect(page).toHaveURL(/\/cart\/?$/);
    await cartPage.expectHeading();

    // Verify there is one row for each product with its expected price, quantity, and line total.
    await expect(page.getByText('Apple', { exact: true })).toHaveCount(1);
    await expect(page.getByText('Mango', { exact: true })).toHaveCount(1);
    await cartPage.expectLineItems([
      { product: 'Apple', 'unit price': '$2.20', quantity: 'x1', 'line total': '$2.20' },
      { product: 'Mango', 'unit price': '$1.00', quantity: 'x1', 'line total': '$1.00' }
    ]);

    // Verify the grand total equals the sum of both line totals.
    await cartPage.expectGrandTotal('$3.20');

    // Verify Clear Cart, Back to Shopping, and Place Order are available.
    await cartPage.expectCartActions();
  });
});