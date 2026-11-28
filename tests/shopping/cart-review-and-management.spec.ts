import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/cart.page';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from '../cart/cart-test-helpers';

test.describe('Shopping page core functionality', () => {
  test('Reviews cart totals and verifies cart navigation and clearing', async ({ page }) => {
    // 1. Sign in, add Apple twice from Shopping, and open Checkout Items.
    await signIn(page);
    const shoppingPage = new ShoppingPage(page);
    await shoppingPage.open();
    const appleCard = page.getByText('Apple', { exact: true }).locator('..');
    await appleCard.getByRole('button', { name: /Add to Cart/ }).click();
    await appleCard.getByRole('button', { name: 'Add to Cart (1)' }).click();
    await shoppingPage.openCheckout();

    const cartPage = new CartPage(page);
    // Verify the Bill shows Apple x2 with the expected line and grand totals.
    await expect(page).toHaveURL(/\/cart\/?$/);
    await cartPage.expectHeading();
    await cartPage.expectLineItems([
      { product: 'Apple', 'unit price': '$2.20', quantity: 'x2', 'line total': '$4.40' }
    ]);
    await cartPage.expectGrandTotal('$4.40');
    await cartPage.expectPlaceOrderEnabled();

    // 2. Return to Shopping without placing the order.
    await cartPage.backToShopping();
    await shoppingPage.expectPath('/shopping');
    await expect(page.getByRole('button', { name: /Checkout Items:\s*2/ })).toBeVisible();

    // 3. Reopen Checkout Items and clear the cart.
    await shoppingPage.openCheckout();
    await cartPage.clear();
    await cartPage.expectEmptyState();
  });
});