<div align="center">

# Scripted QA Automation Framework

**A browser-based test automation framework for the Scripted QA practice application.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.65.1-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![Cucumber.js](https://img.shields.io/badge/Cucumber.js-13.3.0-23D96C?logo=cucumber&logoColor=white)](https://cucumber.io/)

</div>

## Contents

- [Overview](#overview)
- [Technology stack](#technology-stack)
- [Test architecture and coverage](#test-architecture-and-coverage)
- [Getting started](#getting-started)
- [Running tests](#running-tests)
- [Reports](#reports)
- [Type checking](#type-checking)
- [Project structure](#project-structure)

## Overview

This repository contains UI regression tests for the [Scripted QA](https://www.scriptedqa.com/) practice site. It combines behavior-driven Cucumber scenarios with plan-derived Playwright Test cases, written in TypeScript.

The default application URL is `https://www.scriptedqa.com`. Set `BASE_URL` to target another deployment. Tests use the demo credentials displayed on the application's login page. The order flow is for demonstration only; do not enter real payment details.

## Technology stack

| Tool | Version | Role |
| --- | --- | --- |
| [TypeScript](https://www.typescriptlang.org/) | `^5.8.3` | Language for test code and framework scripts |
| [Playwright](https://playwright.dev/) | `^1.65.1` | Browser automation |
| [Playwright Test](https://playwright.dev/docs/test-intro) | `^1.65.1` | Test runner, fixtures, assertions, and HTML reporting |
| [Cucumber.js](https://cucumber.io/) | `^13.3.0` | Gherkin feature runner and tagged scenarios |
| [ts-node](https://typestrong.org/ts-node/) | `^10.9.2` | Executes the TypeScript Cucumber runner |

## Test architecture and coverage

The two test runners are separate entry points and share the reusable Page Objects in `pages/`.

| Suite | Location | Coverage |
| --- | --- | --- |
| Cucumber.js | `features/`, `step-definitions/` | Home-to-Shopping navigation and cart scenarios |
| Playwright Test | `tests/` | Shopping navigation, product catalog and filters, cart item counts, totals, clearing items, and demo order confirmation |

- **Cucumber.js** runs Gherkin scenarios using step definitions, a scenario-scoped world, and browser support from `support/` and `fixtures/`.
- **Playwright Test** runs the plan-derived cases with isolated browser contexts.
- **Page Objects** centralize common page interactions and assertions for reuse across test suites.
- **Browsers:** Playwright Test is configured for Chromium, Firefox, and WebKit. Cucumber scenarios use Google Chrome.
- **Test plans** are maintained in `specs/`.

## Getting started

### Prerequisites

- Node.js and npm
- Google Chrome for Cucumber scenarios
- Playwright browsers for the browser projects you intend to run

### Install dependencies

```sh
npm install
```

Install Chrome for Cucumber, if it is not already available:

```sh
npx playwright install chrome
```

To run Playwright Test across all configured browser projects, install the browsers:

```sh
npx playwright install
```

## Running tests

### Cucumber scenarios

Run the default home-shopping navigation feature:

```sh
npm test
```

Run a specific feature:

```sh
npm run test:home-shopping
npm run test:cart
```

Run Cart scenarios by tag:

```sh
npm run test:cart -- --tags "@sanity"
npm run test:cart -- --tags "@regression"
```

### Playwright Test cases

Run a plan-derived suite in Chromium:

```sh
npx playwright test tests/home/shopping-tab-navigation.spec.ts --project=chromium
npx playwright test tests/shopping --project=chromium
npx playwright test tests/cart --project=chromium
```

Run all plan-derived suites across the configured browser projects:

```sh
npx playwright test tests/home tests/shopping tests/cart
```

To target another deployment, set `BASE_URL` before running the relevant command. In PowerShell:

```powershell
$env:BASE_URL = "https://your-deployment.example"
npm run test:cart
```

## Reports

| Test runner | Output |
| --- | --- |
| Cucumber.js | `reports/cucumber-report.json` and `reports/extent-report.html` |
| Playwright Test | `playwright-report/` |

The Cucumber runner generates its HTML report from the JSON report after a run. It is a local Extent-style report and does not use the Java ExtentReports library.

Open the latest Playwright HTML report with:

```sh
npx playwright show-report
```

## Type checking

```sh
npm run typecheck
```

## Project structure

| Directory | Contents |
| --- | --- |
| `features/` | Cucumber feature files |
| `step-definitions/` | Cucumber step implementations |
| `support/` | Cucumber world and hooks |
| `fixtures/` | Playwright browser fixture |
| `pages/` | Reusable Page Objects |
| `tests/` | Playwright Test cases |
| `specs/` | Test plans |
| `scripts/` | Report generation utilities |
| `reports/` | Generated Cucumber reports |
