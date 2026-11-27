import { Given, Then, When } from '@cucumber/cucumber';
import { TestWorld } from '../support/world';

Given('I am signed in on the Scripted QA home page', async function (this: TestWorld): Promise<void> {
  await this.loginPage.open();
  await this.loginPage.signInWithDisplayedCredentials();
  await this.homePage.expectHomePage();
});

Then(
  'the Categories navigation contains a visible and enabled {string} link',
  async function (this: TestWorld, name: string): Promise<void> {
    await this.homePage.expectCategoryLinkVisibleAndEnabled(name);
  }
);

When(
  'I select the {string} link in Categories',
  async function (this: TestWorld, name: string): Promise<void> {
    await this.homePage.selectCategoryLink(name);
  }
);

Then('the browser path is {string}', async function (this: TestWorld, path: string): Promise<void> {
  await this.shoppingPage.expectPath(path);
});

Then('the page heading {string} is visible', async function (this: TestWorld, heading: string): Promise<void> {
  await this.shoppingPage.expectHeading(heading);
});

Then('at least one product is available in the catalog', async function (this: TestWorld): Promise<void> {
  await this.shoppingPage.expectProductCatalogVisible();
});

Then(
  'the {string} navigation item remains visible',
  async function (this: TestWorld, name: string): Promise<void> {
    await this.homePage.expectCategoryLinkVisibleAndEnabled(name);
  }
);
