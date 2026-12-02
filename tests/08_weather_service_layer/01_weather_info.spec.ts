import { test, expect } from '@playwright/test';
import { WeatherService } from '../../src/services/WeatherService';

test('Validate current Weather for Pune using Service Layer', async ({ request }) => {

    // Arrange
    const cityName = 'Pune';
    const weatherService = new WeatherService(request);

    // Act 
    const response = await weatherService.getWeatherByCity(cityName);
    const responseBody = await response.json();

    // Assert - Status Validation
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(responseBody.name).toBe(cityName);
    expect(responseBody.coord).toBeDefined();
    expect(responseBody.main.temp).toBeDefined();
    expect(responseBody.weather.length).toBeGreaterThan(0);

});