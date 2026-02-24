import { test, expect } from '@playwright/test';

test('Login, add iPhone X to cart, and checkout', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', { waitUntil: 'domcontentloaded', timeout: 15000 });

  // Verify the login page is loaded
  const pageTitle = await page.title();
  expect(pageTitle).toContain('LoginPage');

  // Sign in with credentials - use the updated password
  await page.locator('input[name="username"]').fill('rahulshettyacademy');
  await page.locator('input[name="password"]').fill('Learning@830$3mK2');

  // Click the login button
  await page.locator('input#signInBtn').click();

  // Wait for page to redirect and settle
  await page.waitForURL(/.*/, { timeout: 15000 });
  await page.waitForTimeout(2000);

  // Get page HTML to understand structure
  const html = await page.content();
  
  // Log first 1500 characters to see structure
  console.log('====== Page HTML (first 1500 chars after login) ======');
  console.log(html.substring(0, 1500));
  console.log('====== Searching for iPhone ======');
  console.log('Has iPhone X:', html.includes('iPhone X'));
  console.log('Has iPhone 6:', html.includes('iPhone 6'));
  console.log('Has Blackberry:', html.includes('Blackberry'));
});


