// import { test, expect } from '@playwright/test';

// test('Search Playwright Software on Wikipedia', async ({ page }) => {

//     // Application URL
//     const url = 'https://www.wikipedia.org/';

//     // Open Wikipedia
//     await page.goto(url);

//     // Verify Wikipedia page is loaded
//     await expect(page).toHaveTitle(/Wikipedia/i);

//     // Enter search text
//     await page.locator('#searchInput').fill('Playwright Software');

//     // Click Search button
//     await page.locator('button[type="submit"]').click();

//     // Verify search results page is displayed
//     await expect(page).toHaveURL(/Playwright_Software|Search/);

//     // Verify Playwright text is visible on page
//     await expect(page.locator('body')).toContainText('Playwright');

// });


import { test, expect } from '@playwright/test';

test('Wikipedia Search - Playwright Software', async ({ page }) => {

    // URL
    const url = 'https://www.wikipedia.org';

    // Open Wikipedia
    await page.goto(url);

    // Wait for demo visibility
    // await page.waitForTimeout(2000);

    // Verify title
    await expect(page).toHaveTitle(/Wikipedia/i);


    await page.waitForTimeout(2000);

    await page.getByRole('searchbox', { name: 'Search Wikipedia' }).click();
    await page.getByRole('searchbox', { name: 'Search Wikipedia' }).fill('playwright software');

    // Pause for demo
    await page.waitForTimeout(1000);

    // Click Search button
    await page
        .getByRole('button', { name: 'Search' })
        .click();

    // Wait for results
    await page.waitForTimeout(3000);

    // Verify search results
    await expect(page.locator('body'))
        .toContainText('Playwright');

    // Close page
    await page.close();
});



