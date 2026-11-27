# Shopping Page Core Functionality Test Plan

## Application Overview

Explore and verify four core Scripted QA Shopping page functions: product catalog rendering, search/category/price filtering, adding products to the cart, and reviewing/managing the cart. The Shopping page is an authenticated route at https://www.scriptedqa.com/shopping. From a fresh browser context, sign in with the test account displayed on the login screen, then open Shopping from Categories. Exploration found 15 catalog products across electronics, Fruits, Vegitables, and Sports & Fitness; search, category, and price filters can be combined; a no-results message and Reset All Filters control appear when no products match. Adding a product updates the Checkout Items count; the cart route is /cart and shows item quantity, totals, Place Order, Clear Cart, and Back to Shopping controls. Each scenario below starts with a fresh browser context and an empty cart. Do not place an order; verify its control is present only.

## Test Scenarios

### 1. Shopping page core functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Displays product catalog with product details and add-to-cart controls

**File:** `tests/shopping/product-catalog.spec.ts`

**Steps:**
  1. In a fresh browser context, open https://www.scriptedqa.com/, read the displayed test credentials, sign in, and open Shopping from the Categories navigation.
    - expect: The browser navigates to https://www.scriptedqa.com/shopping.
    - expect: The Products heading and the Shopping navigation item are visible.
  2. Inspect the initial product catalog and Checkout Items control.
    - expect: Product cards are displayed with product name, category, price, and an Add to Cart button.
    - expect: Products from multiple categories are present, including examples such as Laptop (electronics), Apple (Fruits), and Football (Sports & Fitness).
    - expect: Checkout Items initially shows 0 for the fresh, empty cart.

#### 1.2. Filters the catalog by category, price, and search query

**File:** `tests/shopping/product-filters.spec.ts`

**Steps:**
  1. In a fresh browser context, sign in and open Shopping; select Fruits in the category filter.
    - expect: Only products in the Fruits category are displayed (Mango, Apple, and Dragon Fruit were observed).
  2. Select Under $25 in the price filter while Fruits remains selected.
    - expect: Every displayed product matches both the Fruits category and the selected price range.
  3. Enter Apple in Search products while both filters remain active.
    - expect: Apple is displayed as the matching product and non-matching products are hidden.
  4. Replace the search text with a query that matches no product, such as not-a-real-product.
    - expect: The product cards are replaced by the message “No products found matching your current filters.”
    - expect: A Reset All Filters control is visible.
  5. Select Reset All Filters.
    - expect: The search and dropdown filters return to their default values.
    - expect: The full product catalog is displayed again.

#### 1.3. Adds products to cart and updates item counts

**File:** `tests/shopping/add-to-cart.spec.ts`

**Steps:**
  1. In a fresh browser context, sign in and open Shopping; locate the Apple product card and activate its Add to Cart button once.
    - expect: Checkout Items updates from 0 to 1.
    - expect: The Apple card's Add to Cart control reflects one item in the cart.
  2. Activate the Apple Add to Cart control a second time.
    - expect: Checkout Items updates from 1 to 2, confirming repeated additions are counted.

#### 1.4. Reviews cart totals and verifies cart navigation and clearing

**File:** `tests/shopping/cart-review-and-management.spec.ts`

**Steps:**
  1. In a fresh browser context, sign in and open Shopping; add Apple to the cart twice, then activate Checkout Items.
    - expect: The browser navigates to https://www.scriptedqa.com/cart.
    - expect: The Bill view displays Apple with unit price $2.20, quantity x2, line total $4.40, and Grand Total $4.40.
    - expect: A Place Order control is visible; do not activate it.
  2. Select Back to Shopping.
    - expect: The browser returns to the Shopping page.
    - expect: The Checkout Items count remains 2.
  3. Open Checkout Items again and select Clear Cart.
    - expect: The cart displays “Your cart is empty.”
    - expect: The item rows and totals are removed.
    - expect: Back to Shopping remains available.
