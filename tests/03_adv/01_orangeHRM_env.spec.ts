import { test, expect } from '@playwright/test';

test('OrangeHRM - Valid Login', async ({ page }) => {

    // Application URL
    // const url = process.env.APP_URL || "";
    const url = process.env.APP_URL!;
    const userId = process.env.userId!;
    const password = process.env.passwd!;

    
    // Navigate to application
    await page.goto(url);

    // Wait for login page to load
    await page.waitForTimeout(2000);

    // Verify Login Page Title
    await expect(page).toHaveTitle(/OrangeHRM/);

    // Enter Username
    await page.getByRole('textbox', { name: 'Username' }).fill(userId);

    // Enter Password
    await page.getByRole('textbox', { name: 'Password' }).fill(password);

    // Click Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Wait for Dashboard page
    await page.waitForTimeout(2000);

    // Verify Dashboard URL
    await expect(page).toHaveURL(/dashboard/);

    // Verify Dashboard heading
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();

    // Wait for visibility during demo
    await page.waitForTimeout(3000);
});