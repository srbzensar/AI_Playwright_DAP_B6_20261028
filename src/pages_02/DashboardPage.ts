import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage
{

    // private page: Page;
    private readonly dashboardHeading: Locator;
    private userMenu: Locator;
    private logoutMenuItem: Locator;

    constructor(page: Page)
    {
        super(page);
        // this.page = page;

        this.dashboardHeading = this.page.getByRole('heading', {name: 'Dashboard'});
        this.userMenu = page.locator('.oxd-userdropdown-tab');
        this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });
    }

     async verifySuccessfulLogin() {
        await expect(this.page).toHaveURL(/dashboard/);
        await expect(this.dashboardHeading).toBeVisible();
    }

    async logout() {
        await this.userMenu.click();
        await this.logoutMenuItem.click();
        console.log('User has logged out');
    }

    // Duplication of methods from BasePage.ts, so commented out to avoid redundancy
    // async getPageTitle()
    // {
    //     return await this.page.title();
    // }

    // async takeScreenshot(fileName: string)
    // {
    //     await this.page.screenshot({path: fileName});
    // }
}