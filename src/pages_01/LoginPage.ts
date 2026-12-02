import { expect, Locator, Page } from '@playwright/test';

export class LoginPage
{
// Properties
    // Page - for the page fixture which we are going to pass from the test
    private page: Page;

    // Locators as properties
    private txtUsername: Locator;
    private txtPassword: Locator;
    private btnLogin: Locator;

    constructor(page: Page)
    {
        // initialize the page property with the page fixture recieved from the test
        this.page = page;

        // initialize Locators
        this.txtUsername = page.getByRole('textbox', { name: 'Username' });
        this.txtPassword = page.getByRole('textbox', { name: 'Password' });
        this.btnLogin = page.getByRole('button', { name: 'Login' });
    }

    async navigateToApplication(url: string) 
    {
        await this.page.goto(url);
        await expect(this.page).toHaveTitle(/OrangeHRM/i);
        await expect(this.txtUsername).toBeVisible();
    }

    async login(username: string, password: string)
    {
        await this.txtUsername.fill(username);
        await this.txtPassword.fill(password);
        await this.btnLogin.click();
    }

     async verifySuccessfulLogin() {
        await expect(this.page).toHaveURL(/dashboard/);
    }

    async getPageTitle()
    {
        return await this.page.title();
    }

}