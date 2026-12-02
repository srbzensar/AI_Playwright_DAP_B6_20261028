import { test } from '@playwright/test';
import { config } from '../../config/env';
import loginData from '../../testdata/loginData.json';
import { LoginData } from '../../interfaces/LoginData';
import { LoginPage } from '../../src/pages_01/LoginPageEnhanced';

const testData: LoginData[] = loginData;

for (const data of testData) {

    test(data.testName, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToApplication(config.url);

        await loginPage.login(data.username,data.password);

        if (data.expectedResult === 'success') {
            await loginPage.verifySuccessfulLogin();
        } else {
            await loginPage.verifyFailedLogin();
        }
    });
}

