import { test } from '@playwright/test';
import { config } from '../../src/config/env';
import { login_generic } from '../../src/utils/loginHelper';

test.describe('@hooks OrangeHRM Login Tests', () => 
{

    test.beforeEach(async ({ page }) => {
        await page.goto(config.url);
        console.log('Navigated to OrangeHRM login page');
    });

    test('@positive_test OrangeHRM Valid Login', async ({ page }) => {
        // @positive_test is a tag
        // await page.goto(config.url);

        await login_generic(
            page,
            config.username,
            config.password,
            "success"
        );
    });

    test('@negative_test OrangeHRM Invalid Login', async ({ page }) => {
        // @negative_test is a tag
        // await page.goto(config.url);

        await login_generic(
            page,
            config.username,
            "invalidPassword",
            "failure"
        );
    });
});