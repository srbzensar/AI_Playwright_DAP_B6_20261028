import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage
{

    private page: Page;
    private readonly dashboardHeading: Locator;
    private userMenu: Locator;
    private logoutMenuItem: Locator;

    constructor(page: Page)
    {
        this.page = page;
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


    async getPageTitle()
    {
        return await this.page.title();
    }

    async takeScreenshot(fileName: string)
    {
        await this.page.screenshot({path: fileName});
    }
}