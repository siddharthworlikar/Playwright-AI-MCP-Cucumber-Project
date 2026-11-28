import { expect, test } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from '../cart/cart-test-helpers';

test.describe('Shopping page core functionality', () => {
  test('Displays product catalog with product details and add-to-cart controls', async ({ page }) => {
    // 1. Sign in with the displayed credentials and open Shopping from Categories.
    await signIn(page);
    await new HomePage(page).selectCategoryLink('Shopping');

    const shoppingPage = new ShoppingPage(page);
    // Verify the Shopping route, Products heading, and navigation item.
    await shoppingPage.expectPath('/shopping');
    await shoppingPage.expectHeading('Products');
    await new HomePage(page).expectCategoryLinkVisibleAndEnabled('Shopping');

    // 2. Inspect product cards and the Checkout Items control.
    const laptopCard = page.getByText('Laptop', { exact: true }).locator('..');
    await expect(laptopCard).toBeVisible();
    await expect(laptopCard).toContainText('electronics');
    await expect(laptopCard).toContainText('$1000');
    await expect(laptopCard.getByRole('button', { name: 'Add to Cart' })).toBeVisible();

    const appleCard = page.getByText('Apple', { exact: true }).locator('..');
    await expect(appleCard).toBeVisible();
    await expect(appleCard).toContainText('Fruits');
    await expect(appleCard).toContainText('$2.2');
    await expect(appleCard.getByRole('button', { name: 'Add to Cart' })).toBeVisible();

    const footballCard = page.getByText('Football', { exact: true }).locator('..');
    await expect(footballCard).toBeVisible();
    await expect(footballCard).toContainText('Sports & Fitness');
    await expect(footballCard).toContainText('$99.99');
    await expect(footballCard.getByRole('button', { name: 'Add to Cart' })).toBeVisible();

    await expect(page.getByRole('button', { name: /Checkout Items:\s*0/ })).toBeVisible();
  });
});