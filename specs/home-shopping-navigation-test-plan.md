# Home Shopping Tab Navigation Test Case

## Application Overview

Verify the Scripted QA authenticated home page displays an enabled Shopping navigation link and that selecting it opens the Shopping page. Start in a fresh browser context; sign in using the credentials shown on the login screen. During exploration, the Shopping link was visible in the Categories navigation and opened /shopping, where the Products heading, product catalog, and checkout count were displayed.

## Test Scenarios

### 1. Home page core navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Shopping tab is visible and opens the Shopping page

**File:** `tests/home/shopping-tab-navigation.spec.ts`

**Steps:**
  1. In a fresh browser context, open https://www.scriptedqa.com/, read the displayed test credentials, enter them into Username and Password, and select Sign In.
    - expect: The browser navigates to the authenticated home page at /home.
  2. On the home page, locate the Shopping item in the Categories navigation.
    - expect: A visible, enabled link named Shopping is present in the Categories navigation.
  3. Select the Shopping link.
    - expect: The browser navigates to https://www.scriptedqa.com/shopping.
    - expect: The Shopping destination shows the Products heading and the product catalog.
    - expect: The Categories navigation remains visible and the Shopping link remains visible. (The site does not expose a distinct active state for this link.)
