# Scripted QA browser automation

This project uses Cucumber.js feature files, TypeScript step definitions, Page Objects, a scenario-scoped Playwright browser fixture, and a data-driven Scenario Outline for home-page Shopping navigation.

## Run the home Shopping navigation scenario

1. Install dependencies with `npm install`.
2. Install Google Chrome if it is not already available: `npx playwright install chrome`.
3. Run `npm run test:home-shopping`.

## Run Cart sanity or regression scenarios

- Sanity: `npm run test:cart -- --tags "@sanity"`
- Regression: `npm run test:cart -- --tags "@regression"`

The Cucumber runner launches a fresh Chrome browser and context for each scenario. Login credentials are read from the application's visible test-credentials panel. `BASE_URL` can override the default `https://www.scriptedqa.com` URL.

The runner writes `reports/cucumber-report.json` and a generated Extent-style HTML summary at `reports/extent-report.html`. This HTML report is generated locally from Cucumber's JSON output; it does not depend on the Java ExtentReports library. Run `npm run typecheck` to type-check the TypeScript sources.
