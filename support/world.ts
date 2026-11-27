import { setWorldConstructor, World, type IWorldOptions } from '@cucumber/cucumber';
import type { Page } from 'playwright';
import { BrowserFixture } from '../fixtures/browser.fixture';
import { CartPage } from '../pages/cart.page';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { ShoppingPage } from '../pages/shopping.page';

export class TestWorld extends World {
  readonly browserFixture = new BrowserFixture();
  cartPage!: CartPage;
  loginPage!: LoginPage;
  homePage!: HomePage;
  shoppingPage!: ShoppingPage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  get page(): Page {
    return this.browserFixture.page;
  }

  async start(): Promise<void> {
    await this.browserFixture.start();
    this.cartPage = new CartPage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.homePage = new HomePage(this.page);
    this.shoppingPage = new ShoppingPage(this.page);
  }

  async stop(): Promise<void> {
    await this.browserFixture.stop();
  }
}

setWorldConstructor(TestWorld);
