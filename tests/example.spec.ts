import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  const title = await page.title();
  expect(title).toContain('Example');
});

test('example has heading', async ({ page }) => {
  await page.goto('https://example.com');
  const heading = await page.locator('h1');
  await expect(heading).toBeVisible();
});
