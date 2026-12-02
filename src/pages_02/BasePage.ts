import { Page } from '@playwright/test';

export class BasePage
{

    constructor(protected page: Page)
    {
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