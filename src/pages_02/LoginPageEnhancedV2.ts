import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage
{
// Properties
    // private page: Page;

    // Locators as properties
    private readonly txtUsername: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly invalidCredentialsMessage: Locator; 

    constructor(page: Page)
    {
        super(page);
        // initialize the page property with the page fixture recieved from the test
        // this.page = page;

        // initialize Locators
        this.txtUsername = this.page.getByRole('textbox', { name: 'Username' });
        this.txtPassword = this.page.getByRole('textbox', { name: 'Password' });
        this.btnLogin = this.page.getByRole('button', { name: 'Login' });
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

     async verifyFailedLogin() {
        await expect(this.page).toHaveURL(/auth\/login/);
        await expect(this.invalidCredentialsMessage).toHaveText(/Invalid credentials/i);
    }


    // async getPageTitle()
    // {
    //     return await this.page.title();
    // }

    // async takeScreenshot(fileName: string)
    // {
    //     await this.page.screenshot({path: fileName});
    // }

}

