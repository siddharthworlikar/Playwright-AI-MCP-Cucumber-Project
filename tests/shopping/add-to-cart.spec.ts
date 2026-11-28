import { expect, test } from '@playwright/test';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from '../cart/cart-test-helpers';

test.describe('Shopping page core functionality', () => {
  test('Adds products to cart and updates item counts', async ({ page }) => {
    // 1. Sign in, open Shopping, and add Apple once.
    await signIn(page);
    const shoppingPage = new ShoppingPage(page);
    await shoppingPage.open();
    const appleCard = page.getByText('Apple', { exact: true }).locator('..');
    const addAppleToCart = appleCard.getByRole('button', { name: /Add to Cart/ });

    await expect(page.getByRole('button', { name: /Checkout Items:\s*0/ })).toBeVisible();
    await addAppleToCart.click();
    await expect(page.getByRole('button', { name: /Checkout Items:\s*1/ })).toBeVisible();
    await expect(appleCard.getByRole('button', { name: 'Add to Cart (1)' })).toBeVisible();

    // 2. Add Apple a second time.
    await appleCard.getByRole('button', { name: 'Add to Cart (1)' }).click();
    await expect(page.getByRole('button', { name: /Checkout Items:\s*2/ })).toBeVisible();
    await expect(appleCard.getByRole('button', { name: 'Add to Cart (2)' })).toBeVisible();
  });
});