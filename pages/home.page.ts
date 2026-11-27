import { expect } from '@playwright/test';
import { getBaseUrl } from '../utils/app-config';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  private get categoriesNavigation() {
    return this.page.getByRole('complementary').filter({
      has: this.page.getByRole('heading', { name: 'Categories', exact: true })
    });
  }

  async expectHomePage(): Promise<void> {
    await expect(this.page).toHaveURL(new URL('/home', getBaseUrl()).toString());
    await expect(this.categoriesNavigation).toBeVisible();
  }

  async expectCategoryLinkVisibleAndEnabled(name: string): Promise<void> {
    const link = this.categoriesNavigation.getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();
  }

  async selectCategoryLink(name: string): Promise<void> {
    await this.categoriesNavigation.getByRole('link', { name, exact: true }).click();
  }
}
