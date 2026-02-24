# Playwright Test Project

A web automation testing project using Playwright for end-to-end testing.

## Features

- Cross-browser testing (Chromium, Firefox, WebKit)
- Parallel test execution
- HTML test reports
- TypeScript support

## Installation

Install dependencies:
```bash
npm install
```

This will install Playwright along with its browser binaries.

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in UI mode (interactive browser):
```bash
npm run test:ui
```

Run tests in debug mode:
```bash
npm run test:debug
```

Run tests with browser visible:
```bash
npm run test:headed
```

## Project Structure

- `tests/` - Contains test files (*.spec.ts)
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts

## Configuration

Edit `playwright.config.ts` to:
- Change test directory
- Configure browser options
- Set up custom reporters
- Configure retries and timeouts
- Add web server configuration

## Writing Tests

Tests are located in the `tests/` directory with the `.spec.ts` extension.

Example test:
```typescript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://example.com');
  expect(await page.title()).toContain('Example');
});
```

## Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Documentation

- [Playwright Documentation](https://playwright.dev)
- [Playwright Test Guide](https://playwright.dev/docs/intro)
