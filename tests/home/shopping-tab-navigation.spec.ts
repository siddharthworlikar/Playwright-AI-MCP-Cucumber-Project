import { test } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from '../cart/cart-test-helpers';

test.describe('Home page core navigation', () => {
  test('Shopping tab is visible and opens the Shopping page', async ({ page }) => {
    // 1. Sign in with the credentials displayed on the login screen.
    await signIn(page);

    const homePage = new HomePage(page);
    // 2. Verify Shopping is visible and enabled in the Categories navigation.
    await homePage.expectCategoryLinkVisibleAndEnabled('Shopping');

    // 3. Select Shopping.
    await homePage.selectCategoryLink('Shopping');

    const shoppingPage = new ShoppingPage(page);
    // Verify the route, Products heading, and product catalog.
    await shoppingPage.expectPath('/shopping');
    await shoppingPage.expectHeading('Products');
    await shoppingPage.expectProductCatalogVisible();

    // Verify Categories navigation and the Shopping link remain visible.
    await homePage.expectCategoryLinkVisibleAndEnabled('Shopping');
  });
});