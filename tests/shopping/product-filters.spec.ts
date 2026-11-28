import { expect, test } from '@playwright/test';
import { ShoppingPage } from '../../pages/shopping.page';
import { signIn } from '../cart/cart-test-helpers';

test.describe('Shopping page core functionality', () => {
  test('Filters the catalog by category, price, and search query', async ({ page }) => {
    // 1. Sign in, open Shopping, and select Fruits in the category filter.
    await signIn(page);
    const shoppingPage = new ShoppingPage(page);
    await shoppingPage.open();
    const categoryFilter = page.getByRole('combobox').nth(0);
    const priceFilter = page.getByRole('combobox').nth(1);
    const searchBox = page.getByRole('textbox', { name: 'Search products...' });
    const addToCartButtons = page.getByRole('button', { name: 'Add to Cart', exact: true });

    await categoryFilter.selectOption('Fruits');
    await expect(categoryFilter).toHaveValue('Fruits');
    await expect(page.getByText('Mango', { exact: true })).toBeVisible();
    await expect(page.getByText('Apple', { exact: true })).toBeVisible();
    await expect(page.getByText('Dragon Fruit', { exact: true })).toBeVisible();
    await expect(page.getByText('Laptop', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Football', { exact: true })).toHaveCount(0);
    await expect(addToCartButtons).toHaveCount(3);

    // 2. Select Under $25 while keeping Fruits selected.
    await priceFilter.selectOption('under-25');
    await expect(categoryFilter).toHaveValue('Fruits');
    await expect(priceFilter).toHaveValue('under-25');
    await expect(page.getByText('Mango', { exact: true }).locator('..')).toContainText('$1');
    await expect(page.getByText('Apple', { exact: true }).locator('..')).toContainText('$2.2');
    await expect(page.getByText('Dragon Fruit', { exact: true }).locator('..')).toContainText('$5');
    await expect(addToCartButtons).toHaveCount(3);

    // 3. Search for Apple with both filters still applied.
    await searchBox.fill('Apple');
    await expect(page.getByText('Apple', { exact: true })).toBeVisible();
    await expect(page.getByText('Mango', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Dragon Fruit', { exact: true })).toHaveCount(0);
    await expect(addToCartButtons).toHaveCount(1);

    // 4. Replace the search query with one that matches no products.
    await searchBox.fill('not-a-real-product');
    await expect(page.getByText('No products found matching your current filters.')).toBeVisible();
    await expect(addToCartButtons).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Reset All Filters' })).toBeVisible();

    // 5. Reset the search and dropdown filters.
    await page.getByRole('button', { name: 'Reset All Filters' }).click();
    await expect(searchBox).toHaveValue('');
    await expect(categoryFilter).toHaveValue('All');
    await expect(priceFilter).toHaveValue('All');
    await expect(page.getByText('Laptop', { exact: true })).toBeVisible();
    await expect(page.getByText('Apple', { exact: true })).toBeVisible();
    await expect(page.getByText('Football', { exact: true })).toBeVisible();
    await expect(addToCartButtons).toHaveCount(15);
  });
});