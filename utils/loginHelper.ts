import { expect, Page } from '@playwright/test';

export async function login(
    page: Page,
    username: string,
    password: string
) {

    await expect(page).toHaveTitle(/OrangeHRM/);

    await page
        .getByRole('textbox', { name: 'Username' })
        .fill(username);

    await page
        .getByRole('textbox', { name: 'Password' })
        .fill(password);

    await page
        .getByRole('button', { name: 'Login' })
        .click();

    await expect(page).toHaveURL(/dashboard/);

    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();
}



export async function login_enhanced(
    page: Page,
    username: string,
    password: string
) {

   // Page Validation
    await expect(page).toHaveTitle(/OrangeHRM/);
 
    // Element Locators
    const usernameTextbox = page.getByRole('textbox', { name: 'Username' });
    const passwordTextbox = page.getByRole('textbox', { name: 'Password' });
    const loginButton = page.getByRole('button', { name: 'Login' });
 
    // Login Page Validations
    await expect(usernameTextbox).toBeVisible();
    await expect(passwordTextbox).toBeVisible();
    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();
 
    // Login Action
    await usernameTextbox.fill(username);
 
    await passwordTextbox.fill(password);
 
    await loginButton.click();
 
    // Post Login Validations
    await expect(page).toHaveURL(/dashboard/);
 
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();
}

export async function login_generic(
    page: Page,
    username: string,
    password: string,
    expectedResult: string
) {

   // Page Validation
    await expect(page).toHaveTitle(/OrangeHRM/);
 
    // Element Locators
    const usernameTextbox = page.getByRole('textbox', { name: 'Username' });
    const passwordTextbox = page.getByRole('textbox', { name: 'Password' });
    const loginButton = page.getByRole('button', { name: 'Login' });
 
    // Login Page Validations
    await expect(usernameTextbox).toBeVisible();
    await expect(passwordTextbox).toBeVisible();
    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();
 
    // Login Action
    await usernameTextbox.fill(username);
 
    await passwordTextbox.fill(password);
 
    await loginButton.click();
 
    if(expectedResult === 'success')
    {
        // Post Login Validations
        await expect(page).toHaveURL(/dashboard/);
    
        await expect(
            page.getByRole('heading', { name: 'Dashboard' })
        ).toBeVisible();
    }
    else
    {
        await expect(
            page.getByText('Invalid credentials')
        ).toBeVisible();
    }
}