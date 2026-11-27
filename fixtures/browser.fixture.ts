import { chromium, type Browser, type BrowserContext, type Page } from 'playwright';

export class BrowserFixture {
  private browser?: Browser;
  private context?: BrowserContext;
  private current?: Page;

  get page(): Page {
    if (!this.current) {
      throw new Error('The browser fixture has not been started.');
    }
    return this.current;
  }

  get currentPage(): Page | undefined {
    return this.current;
  }

  async start(): Promise<void> {
    this.browser = await chromium.launch({
      channel: 'chrome',
      headless: process.env.HEADLESS !== 'false'
    });
    this.context = await this.browser.newContext();
    this.current = await this.context.newPage();
  }

  async stop(): Promise<void> {
    this.current = undefined;
    if (this.context) {
      await this.context.close();
      this.context = undefined;
    }
    if (this.browser) {
      await this.browser.close();
      this.browser = undefined;
    }
  }
}
