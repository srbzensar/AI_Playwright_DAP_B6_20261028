import { test, expect } from '@playwright/test';
import { config } from '../../src/config/env';

test('Get Weather Details - valid city @positive', async ({ request }) =>
{
    const response = await request.
    get(`${config.owm_url}/data/2.5/weather?q=Pune&appid=${config.owm_key}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log(responseBody);

    expect(responseBody.name)
    .toBe('Pune');

    expect(responseBody.coord)
        .toBeTruthy();

    expect(responseBody.main.temp)
        .toBeDefined();
});
