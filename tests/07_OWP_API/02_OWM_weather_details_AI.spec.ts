import { test, expect } from '@playwright/test';
import { config } from '../../src/config/env';

test('Verify OpenWeatherMap Weather Details for Pune', async ({ request }) => {

    // Arrange
    const cityName = 'Pune';

    const url =
        `${config.owm_url}/data/2.5/weather?q=${cityName}&appid=${config.owm_key}&units=metric`;

    // Act
    const response = await request.get(url);

    // Assert - Status Validation
    expect(response.status()).toBe(200);

    // Assert - Response Header Validation
    expect(
        response.headers()['content-type']
    ).toContain('application/json');

    // Convert response to JSON
    const responseBody = await response.json();

    console.log(responseBody);

    // Validate City
    expect(responseBody.name).toBe(cityName);

    // Validate Country
    expect(responseBody.sys.country).toBe('IN');

    // Validate Temperature
    expect(typeof responseBody.main.temp).toBe('number');

    // Temperature should be realistic
    expect(responseBody.main.temp).toBeGreaterThan(-50);
    expect(responseBody.main.temp).toBeLessThan(60);

    // Validate Coordinates
    expect(responseBody.coord).toHaveProperty('lat');
    expect(responseBody.coord).toHaveProperty('lon');

    // Validate Coordinate Types
    expect(typeof responseBody.coord.lat).toBe('number');
    expect(typeof responseBody.coord.lon).toBe('number');

    // Print values
    console.log(`City: ${responseBody.name}`);
    console.log(`Country: ${responseBody.sys.country}`);
    console.log(`Temperature: ${responseBody.main.temp}`);
    console.log(`Latitude: ${responseBody.coord.lat}`);
    console.log(`Longitude: ${responseBody.coord.lon}`);
});