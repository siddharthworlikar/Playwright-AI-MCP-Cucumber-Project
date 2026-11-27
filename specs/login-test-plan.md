# Login Functionality Test Plan

## Application Overview

Scripted QA is a public QA automation playground with a sign-in screen at https://www.scriptedqa.com/. The login screen presents Username and Password fields, a Sign In button, and a visible Credentials helper containing the test account. Valid sign-in navigates to /home, which displays a welcome heading, category links, and a Sign Out button. Invalid and empty submissions remain on the sign-in screen and display “Oops! The credentials are incorrect.” The password field is an HTML password input. Scope: five independent functional scenarios covering the sign-in UI, credential entry and masking, successful authentication, rejected credentials, and empty/partial submissions. Start each scenario in a fresh browser context at the root URL; obtain valid test credentials from the on-page Credentials helper rather than hard-coding them. No password reveal, forgot-password, or remember-me controls were observed during exploration.

## Test Scenarios

### 1. Login functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Displays the sign-in form and credential helper

**File:** `tests/login/login-screen-and-credential-helper.spec.ts`

**Steps:**
  1. Open https://www.scriptedqa.com/ in a fresh browser context.
    - expect: The page title is Scripted QA and the Sign In heading is visible.
  2. Inspect the sign-in controls and the Credentials helper.
    - expect: Username and Password textboxes and a Sign In button are visible and usable.
    - expect: The Credentials helper displays a username and password that can be used for the successful sign-in scenario.

#### 1.2. Accepts credential input and masks the password

**File:** `tests/login/credential-entry-and-password-masking.spec.ts`

**Steps:**
  1. Open the root URL in a fresh browser context and read the username and password from the Credentials helper.
    - expect: The sign-in form is visible.
  2. Enter the helper's username in Username and the helper's password in Password.
    - expect: The Username textbox retains the entered username.
    - expect: The Password textbox retains the entered password while rendering it as a password-type input so characters are masked.
    - expect: Entering credentials does not submit the form or navigate away.

#### 1.3. Signs in with the displayed valid credentials

**File:** `tests/login/successful-sign-in.spec.ts`

**Steps:**
  1. Open the root URL in a fresh browser context and read both values from the Credentials helper.
    - expect: The sign-in form is visible.
  2. Enter the displayed username and password, then activate Sign In.
    - expect: The browser navigates to /home.
    - expect: The authenticated home page displays the welcome heading and a Sign Out button.
    - expect: The Categories navigation is visible.

#### 1.4. Rejects invalid username or password

**File:** `tests/login/rejects-invalid-credentials.spec.ts`

**Steps:**
  1. Open the root URL in a fresh browser context and submit a username that does not match the Credentials helper with an arbitrary non-empty password.
    - expect: The browser remains on the sign-in page and does not expose the authenticated home page.
    - expect: The message “Oops! The credentials are incorrect.” is displayed.
  2. Replace the inputs with the displayed valid username and an incorrect non-empty password, then submit again.
    - expect: The login attempt is rejected with the same incorrect-credentials message.
    - expect: The browser remains on the sign-in page.

#### 1.5. Keeps the user unauthenticated when fields are empty or incomplete

**File:** `tests/login/empty-and-partial-submission.spec.ts`

**Steps:**
  1. Open the root URL in a fresh browser context and submit the form with both fields empty.
    - expect: The browser remains on the sign-in page and displays “Oops! The credentials are incorrect.”
  2. Clear the form, enter a username only, and submit.
    - expect: The user is not authenticated and remains on the sign-in page.
  3. Clear the form, enter a password only, and submit.
    - expect: The user is not authenticated and remains on the sign-in page.
