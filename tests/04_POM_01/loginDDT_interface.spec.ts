import { test } from '@playwright/test';
import { config } from '../../src/config/env';
import loginData from '../../testdata/loginData.json';
import { LoginData } from '../../src/interfaces/LoginData';
import { LoginPage } from '../../src/pages_01/LoginPageEnhanced';

// interface usage for the test data
const testData: LoginData[] = loginData; // it will work and we will get the intellisense for the properties of the object
// if the data is not in the correct format then it will give the error at compile time and we will not be able to run the tests

// const testData = loginData; // it will work but we will not get the intellisense for the properties of the object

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

