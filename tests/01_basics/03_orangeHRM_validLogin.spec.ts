import { test, expect } from '@playwright/test';

test('OrangeHRM - Valid Login', async ({ page }) => {

    // Application URL
    const url = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';


    
    // Navigate to application
    await page.goto(url);

    // Wait for login page to load
    await page.waitForTimeout(2000);

    // Verify Login Page Title
    await expect(page).toHaveTitle(/OrangeHRM/);

    // Enter Username
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');

    // Enter Password
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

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