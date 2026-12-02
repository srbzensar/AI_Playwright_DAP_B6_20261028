import { test, expect } from '@playwright/test';
import { WeatherService } from '../../src/services/WeatherService';
import weatherData from '../../testdata/weatherData.json';

// weatherData.forEach((data) => {
    
//     test(`Validate weather response for ${data.city}`, async ({ request }) =>
//     {
//         // Arrange
//         const weatherService = new WeatherService(request);

//         // Act
//         const response = await weatherService.getWeatherByCity(data.city);
//         const responseBody = await response.json();

//         // Assert
//         expect(response.status()).toBe(data.expectedStatus);

//         if (data.expectedStatus === 200)
//         {
//             expect(response.ok()).toBeTruthy();
//             expect(responseBody.name).toBe(data.city);
//             expect(responseBody.coord).toBeDefined();
//             expect(responseBody.main.temp).toBeDefined();
//         }
//         else
//         {
//             expect(response.ok()).toBeFalsy();
//             expect(responseBody.message).toBeTruthy();
//         }
//     });
// });


weatherData.forEach(({city, expectedStatus}) => {
    
    test(`Validate weather response for ${city}`, async ({ request }) =>
    {
        // Arrange
        const weatherService = new WeatherService(request);

        // Act
        const response = await weatherService.getWeatherByCity(city);
        const responseBody = await response.json();

        // Assert
        expect(response.status()).toBe(expectedStatus);

        if (expectedStatus === 200)
        {
            expect(response.ok()).toBeTruthy();
            expect(responseBody.name).toBe(city);
            expect(responseBody.coord).toBeDefined();
            expect(responseBody.main.temp).toBeDefined();
        }
        else
        {
            expect(response.ok()).toBeFalsy();
            expect(responseBody.message).toBeTruthy();
        }
    });
});