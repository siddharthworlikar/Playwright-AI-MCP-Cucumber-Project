# Cart Page Core Functionality Test Plan

## Application Overview

Verify four major Cart page behaviors in Scripted QA: empty-cart navigation, accurate item/total calculation, clearing the cart, and successful order confirmation. The cart is an authenticated route at https://www.scriptedqa.com/cart. For each independent scenario, start with a fresh browser context, sign in with the credentials shown on the login screen, and use the Shopping page to create any needed cart data. Exploration confirmed the empty state text “Your cart is empty.” and Back to Shopping control; the populated Bill shows item, price, quantity, line total, Grand Total, Clear Cart, Back to Shopping, and Place Order controls. Adding one Apple ($2.20) and one Mango ($1.00) produced a $3.20 grand total. Clicking Place Order displayed “Order Placed Successfully!” and “Thank you for your purchase.” Do not use real payment details; this is a demo flow.

## Test Scenarios

### 1. Cart page core functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Displays the empty-cart state and returns to Shopping

**File:** `tests/cart/empty-cart-and-navigation.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page, sign in using the credentials shown there, and navigate directly to https://www.scriptedqa.com/cart without adding any products.
    - expect: The browser is on the Cart page at /cart.
    - expect: The Bill heading and “Your cart is empty.” message are visible.
    - expect: Back to Shopping is visible.
    - expect: No item rows, totals, Clear Cart control, or Place Order control are shown.
  2. Select Back to Shopping.
    - expect: The browser navigates to /shopping and displays the Shopping product catalog.

#### 1.2. Shows cart line items and calculates the grand total correctly

**File:** `tests/cart/itemized-bill-and-total.spec.ts`

**Steps:**
  1. In a fresh browser context, sign in, open Shopping, add one Apple ($2.20) and one Mango ($1.00), and open Checkout Items.
    - expect: The browser navigates to /cart and displays the Bill heading.
    - expect: The bill contains one Apple row with price $2.20, quantity x1, and line total $2.20.
    - expect: The bill contains one Mango row with price $1.00, quantity x1, and line total $1.00.
    - expect: Grand Total is $3.20, equal to the sum of the line totals.
    - expect: Clear Cart, Back to Shopping, and Place Order controls are visible.

#### 1.3. Clears all cart items and restores the empty state

**File:** `tests/cart/clear-cart.spec.ts`

**Steps:**
  1. In a fresh browser context, sign in, add at least two products to the cart from Shopping, and open the Cart page.
    - expect: The Bill contains the added product rows and a Grand Total.
  2. Select Clear Cart.
    - expect: All item rows and totals are removed.
    - expect: The page displays “Your cart is empty.”
    - expect: Back to Shopping remains visible; Clear Cart and Place Order are no longer shown.

#### 1.4. Places an order and displays the success confirmation

**File:** `tests/cart/place-order.spec.ts`

**Steps:**
  1. In a fresh browser context, sign in, add a product to the cart from Shopping, open the Cart page, and verify the cart is populated.
    - expect: The Bill displays the selected item and a Grand Total.
    - expect: Place Order is visible and enabled.
  2. Select Place Order once.
    - expect: The browser remains on /cart and displays “Order Placed Successfully!” and “Thank you for your purchase.”
    - expect: The itemized bill and Place Order control are replaced by the order confirmation.
    - expect: Back to Shopping is visible and returns to /shopping when selected.
