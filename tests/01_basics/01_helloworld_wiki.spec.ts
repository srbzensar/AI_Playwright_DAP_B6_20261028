import {test, expect} from '@playwright/test';

// test('launch wikipedia and check title', async ({ page }) => 
// {
// });

// test('launch wikipedia and check title', async ({ browser }) => {
test.skip('launch wikipedia and check title', async ({ page }) => {
    // const context = await browser.newContext();
    // const page = await context.newPage();

    // Arrange
    const url = 'https://www.wikipedia.org/';

    // Actions
    // navigate to particular url
    await page.goto(url);
    // wait to see the output for demo purposes
    await page.waitForTimeout(5000); // not recommended for production code, just for demo purposes

    // Assert
    await expect(page).toHaveTitle('Wikipedia'); // validation/ assertion 
});


test('launch wikipedia and search', async ({ page }) => {

    // Arrange
    const url = 'https://www.wikipedia.org/';

    // Actions
    // navigate to particular url
    await page.goto(url);
    // wait to see the output for demo purposes
    // await page.waitForTimeout(5000); // not recommended for production code, just for demo purposes

    // console.log(page.title());
    console.log(await page.title());  // recommended to use await when 

    // Assert
    await expect(page).toHaveTitle('Wikipedia'); // validation/ assertion 
});
