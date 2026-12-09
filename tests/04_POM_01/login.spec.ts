import { test } from '@playwright/test';
import { config } from '../../src/config/env';
import { LoginPage } from '../../src/pages_01/LoginPageEnhancedV2';
import { DashboardPage } from '../../src/pages_01/DashboardPage';

test.describe('OrangeHRM Login Tests', () => {

    test.skip('TC001 - Valid Login', async ({ page }) => {
        // Arrange
        const loginPage = new LoginPage(page);
        
        // Act
        await loginPage.navigateToApplication(config.url);
        await loginPage.login(config.username, config.password);

        // Assert
        // await loginPage.verifySuccessfulLogin();
        console.log(await loginPage.getPageTitle());
    });

     test('TC002 - Valid Login Enhanced', async ({ page }) => {
        // Arrange
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        
        // Act
        await loginPage.navigateToApplication(config.url);
        await loginPage.takeScreenshot('TC002_ValidLogin_BeforeLogin.png');
        await loginPage.login(config.username, config.password);

        // Assert
        await dashboardPage.verifySuccessfulLogin();
        console.log(await dashboardPage.getPageTitle());
        await dashboardPage.takeScreenshot('TC002_ValidLogin_AfterLogin.png');
    });
});