import { test, expect } from '@playwright/test';
import { WeatherService } from '../../src/services/WeatherServiceEnhanced';

test('Verify weather details in metric units', async ({ request }) => 
    {
        const weatherService = new WeatherService(request);
        const city = 'Pune';

        const response = await weatherService.getWeatherInMetricUnits(city);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        console.log(responseBody);

        expect(responseBody.name).toBe(city);
        expect(responseBody.sys.country).toBe('IN');
        expect(typeof responseBody.main.temp).toBe('number');
        expect(responseBody.coord).toHaveProperty('lat');
        expect(responseBody.coord).toHaveProperty('lon');

        console.log(`Temperature: ${responseBody.main.temp} °C`);
    }
);

test('Verify weather details in imperial units', async ({ request }) => 
    {
        const weatherService = new WeatherService(request);
        const city = 'Pune';

        const response = await weatherService.getWeatherInImperialUnits(city);

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');

        const responseBody = await response.json();
        console.log(responseBody);

        expect(responseBody.name).toBe(city);
        expect(responseBody.sys.country).toBe('IN');
        expect(typeof responseBody.main.temp).toBe('number');
        expect(responseBody.coord).toHaveProperty('lat');
        expect(responseBody.coord).toHaveProperty('lon');

        console.log(`Temperature: ${responseBody.main.temp} °F`);
    }
);