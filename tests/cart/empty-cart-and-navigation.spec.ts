import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/cart.page';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from './cart-test-helpers';

test.describe('Cart page core functionality', () => {
  test('Displays the empty-cart state and returns to Shopping', async ({ page }) => {
    // 1. Sign in with the displayed credentials and open /cart without adding products.
    await signIn(page);
    const cartPage = new CartPage(page);
    await cartPage.open();

    // Verify the browser is on the Cart page at /cart.
    await expect(page).toHaveURL(/\/cart\/?$/);

    // Verify the Bill heading and empty-cart message are visible with no cart controls or totals.
    await cartPage.expectHeading();
    await cartPage.expectEmptyState();

    // 2. Select Back to Shopping.
    await cartPage.backToShopping();

    // Verify /shopping and the product catalog are displayed.
    const shoppingPage = new ShoppingPage(page);
    await shoppingPage.expectPath('/shopping');
    await shoppingPage.expectProductCatalogVisible();
  });
});