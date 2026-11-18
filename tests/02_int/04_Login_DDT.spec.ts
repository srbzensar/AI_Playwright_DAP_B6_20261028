import { test } from '@playwright/test';
import { config } from '../../config/env';
import { login_generic } from '../../utils/loginHelper';
import loginData from '../../testdata/loginData.json';

test.describe('OrangeHRM Login DDT', () => 
{

    test.beforeEach(async ({ page }) => {
        await page.goto(config.url);
        console.log('Navigated to OrangeHRM login page');
    });

    test.afterEach( () => {
        console.log("Test finished");
    });

    for(const data of loginData)
    {
        test(data.testName, async ({ page }) => {

            await login_generic(
                page,
                data.username,
                data.password,
                data.expectedResult
            );
        });
    }
});