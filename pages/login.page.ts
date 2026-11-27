import { expect } from '@playwright/test';
import { getBaseUrl } from '../utils/app-config';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  async open(): Promise<void> {
    await this.page.goto(getBaseUrl());
    await expect(this.page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  }

  async signInWithDisplayedCredentials(): Promise<void> {
    const displayedCredentials = (await this.page.locator('strong').allTextContents()).map((value) =>
      value.trim()
    );
    if (displayedCredentials.length < 2 || !displayedCredentials[0] || !displayedCredentials[1]) {
      throw new Error('The login page did not expose both test credentials.');
    }

    await this.page.getByRole('textbox', { name: 'Username' }).fill(displayedCredentials[0]);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(displayedCredentials[1]);
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }
}
