import { Then, When, type DataTable } from '@cucumber/cucumber';
import type { CartLineItem } from '../pages/cart.page';
import { TestWorld } from '../support/world';

When('I open the Cart page', async function (this: TestWorld): Promise<void> {
  await this.cartPage.open();
});

Then('the Cart page displays its empty state', async function (this: TestWorld): Promise<void> {
  await this.cartPage.expectEmptyState();
});

When('I return to Shopping from the Cart', async function (this: TestWorld): Promise<void> {
  await this.cartPage.backToShopping();
});

When(
  'I add {string} and {string} to the cart',
  async function (this: TestWorld, firstProduct: string, secondProduct: string): Promise<void> {
    await this.shoppingPage.open();
    await this.shoppingPage.addProductToCart(firstProduct);
    await this.shoppingPage.addProductToCart(secondProduct);
  }
);

When('I add {string} to the cart', async function (this: TestWorld, product: string): Promise<void> {
  await this.shoppingPage.open();
  await this.shoppingPage.addProductToCart(product);
});

When('I open Checkout Items', async function (this: TestWorld): Promise<void> {
  await this.shoppingPage.openCheckout();
});

Then(
  'the bill lists these products:',
  async function (this: TestWorld, table: DataTable): Promise<void> {
    const items: CartLineItem[] = table.hashes().map((row) => {
      const requiredCell = (heading: string): string => {
        const value = row[heading];
        if (!value) {
          throw new Error('Cart item table is missing a value for "' + heading + '".');
        }
        return value;
      };

      return {
        product: requiredCell('product'),
        'unit price': requiredCell('unit price'),
        quantity: requiredCell('quantity'),
        'line total': requiredCell('line total')
      };
    });
    await this.cartPage.expectLineItems(items);
  }
);

Then(
  'the cart grand total is {string}',
  async function (this: TestWorld, amount: string): Promise<void> {
    await this.cartPage.expectGrandTotal(amount);
  }
);

Then('the cart management controls are available', async function (this: TestWorld): Promise<void> {
  await this.cartPage.expectCartActions();
});

Then('the Place Order control is enabled', async function (this: TestWorld): Promise<void> {
  await this.cartPage.expectPlaceOrderEnabled();
});

When('I clear the cart', async function (this: TestWorld): Promise<void> {
  await this.cartPage.clear();
});

When('I place the order', async function (this: TestWorld): Promise<void> {
  await this.cartPage.placeOrder();
});

Then('the order confirmation is displayed', async function (this: TestWorld): Promise<void> {
  await this.cartPage.expectOrderConfirmation();
});
