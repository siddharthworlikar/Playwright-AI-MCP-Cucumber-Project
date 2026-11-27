import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/cart.page';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from './cart-test-helpers';

test.describe('Cart page core functionality', () => {
  test('Places an order and displays the success confirmation', async ({ page }) => {
    // 1. Sign in, add Apple from Shopping, open the Cart page, and verify it is populated.
    await signIn(page);
    const shoppingPage = new ShoppingPage(page);
    await shoppingPage.open();
    await shoppingPage.addProductToCart('Apple');
    await shoppingPage.openCheckout();

    const cartPage = new CartPage(page);
    await expect(page).toHaveURL(/\/cart\/?$/);
    await cartPage.expectHeading();
    await cartPage.expectLineItems([
      { product: 'Apple', 'unit price': '$2.20', quantity: 'x1', 'line total': '$2.20' }
    ]);
    await cartPage.expectGrandTotal('$2.20');
    await cartPage.expectPlaceOrderEnabled();

    // 2. Select Place Order once.
    await cartPage.placeOrder();

    // Verify the confirmation appears on /cart and replaces the itemized bill and Place Order control.
    await expect(page).toHaveURL(/\/cart\/?$/);
    await cartPage.expectOrderConfirmation();
    await expect(page.getByText('Apple', { exact: true })).toHaveCount(0);

    // Verify Back to Shopping returns to the product catalog.
    await cartPage.backToShopping();
    await shoppingPage.expectPath('/shopping');
    await shoppingPage.expectProductCatalogVisible();
  });
});