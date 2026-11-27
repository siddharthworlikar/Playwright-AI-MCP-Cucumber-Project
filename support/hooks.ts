import { After, Before, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { TestWorld } from './world';

setDefaultTimeout(30_000);

Before(async function (this: TestWorld): Promise<void> {
  await this.start();
});

After(async function (this: TestWorld, scenario): Promise<void> {
  try {
    const page = this.browserFixture.currentPage;
    if (scenario.result?.status === Status.FAILED && page) {
      await this.attach(await page.screenshot(), 'image/png');
    }
  } finally {
    await this.stop();
  }
});
