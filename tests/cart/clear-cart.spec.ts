import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/cart.page';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from './cart-test-helpers';

test.describe('Cart page core functionality', () => {
  test('Clears all cart items and restores the empty state', async ({ page }) => {
    // 1. Sign in, add at least two products from Shopping, and open the Cart page.
    await signIn(page);
    const shoppingPage = new ShoppingPage(page);
    await shoppingPage.open();
    await shoppingPage.addProductToCart('Apple');
    await shoppingPage.addProductToCart('Mango');
    await shoppingPage.openCheckout();

    const cartPage = new CartPage(page);
    // Verify the Bill contains the added products and a Grand Total.
    await cartPage.expectHeading();
    await cartPage.expectLineItems([
      { product: 'Apple', 'unit price': '$2.20', quantity: 'x1', 'line total': '$2.20' },
      { product: 'Mango', 'unit price': '$1.00', quantity: 'x1', 'line total': '$1.00' }
    ]);
    await cartPage.expectGrandTotal('$3.20');

    // 2. Select Clear Cart.
    await cartPage.clear();

    // Verify all product rows and totals are removed and the empty state is restored.
    await expect(page.getByText('Apple', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Mango', { exact: true })).toHaveCount(0);
    await cartPage.expectEmptyState();
  });
});