import { expect, Locator, Page } from '@playwright/test';

export class LoginPage
{
// Properties
    // Page - for the page fixture which we are going to pass from the test
    private page: Page;

    // Locators as properties
    private readonly txtUsername: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    // private readonly dashboardHeading: Locator;
    private readonly invalidCredentialsMessage: Locator; 

    constructor(page: Page)
    {
        // initialize the page property with the page fixture recieved from the test
        this.page = page;

        // initialize Locators
        this.txtUsername = this.page.getByRole('textbox', { name: 'Username' });
        this.txtPassword = this.page.getByRole('textbox', { name: 'Password' });
        this.btnLogin = this.page.getByRole('button', { name: 'Login' });
        // this.dashboardHeading = this.page.getByRole('heading', {name: 'Dashboard'});
        this.invalidCredentialsMessage = this.page.locator('.oxd-alert-content-text');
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

    //  async verifySuccessfulLogin() {
    //     await expect(this.page).toHaveURL(/dashboard/);
    //     await expect(this.dashboardHeading).toBeVisible();
    // }

     async verifyFailedLogin() {
        await expect(this.page).toHaveURL(/auth\/login/);
        await expect(this.invalidCredentialsMessage).toHaveText(/Invalid credentials/i);
    }


    async getPageTitle()
    {
        return await this.page.title();
    }

    async takeScreenshot(fileName: string)
    {
        await this.page.screenshot({path: fileName});
    }

}

