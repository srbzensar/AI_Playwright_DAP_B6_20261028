import { test } from '@playwright/test';
import { config } from '../../src/config/env';
import { login, login_enhanced } from '../../src/utils/loginHelper';

test('OrangeHRM Valid Login', async ({ page }) => {

    await page.goto(config.url);

    // await login(
    //     page,
    //     config.username,
    //     config.password
    // );

    await login_enhanced(
        page,
        config.username,
        config.password
    );
});