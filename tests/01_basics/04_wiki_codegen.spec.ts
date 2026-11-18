import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.wikipedia.org/');
  await expect(page.getByRole('navigation', { name: 'Top languages' })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search Wikipedia' }).click();
  await page.getByRole('searchbox', { name: 'Search Wikipedia' }).fill('Playwright (software)');
  await page.getByRole('button', { name: 'Search' }).click();
//   await expect(page.getByText('Playwright')).toBeVisible();
//   await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
await expect(page.locator('body')).toContainText('Playwright');

});