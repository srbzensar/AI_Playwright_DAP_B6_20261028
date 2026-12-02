import { test, expect } from '@playwright/test';
import { WeatherService } from '../../src/services/WeatherService';

test('Validate response for invalid API key', async ({ request }) =>
{
    // Arrange
    const weatherService = new WeatherService(request);

    // Act
    const response = await weatherService.getWeatherWithInvalidKey('Pune');
    const responseBody = await response.json();

    // Assert
    expect(response.status()).toBe(401);
    expect(response.ok()).toBeFalsy();
    expect(responseBody.message).toBeTruthy();
});


