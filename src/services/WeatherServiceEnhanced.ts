import { APIRequestContext } from '@playwright/test';
import { config } from '../config/env';
import { WeatherUnit } from '../enums/weatherUnit';

// enum usage for the units of measurement - WeatherUnit enum is defined in src/enums/weatherUnit.ts
export class WeatherService {

    private request: APIRequestContext;
    private endpoint: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.endpoint = `${config.owm_url}/data/2.5/weather`;
    }

    private async getWeather(city: string, units: WeatherUnit) 
    {
        return await this.request.get(
            this.endpoint,
            {
                params: {
                    q: city,
                    appid: config.owm_key,
                    units: units
                }
            }
        );
    }

    async getWeatherInMetricUnits(city: string) {
        return await this.getWeather(city, WeatherUnit.METRIC);
    }

    async getWeatherInImperialUnits(city: string) {
        return await this.getWeather(city, WeatherUnit.IMPERIAL);
    }

    async getWeatherByCity(city: string) {
        return await this.getWeather(city, WeatherUnit.METRIC);
    }

    async getWeatherWithInvalidKey(city: string) {

        return await this.request.get(
            this.endpoint,
            {
                params: {
                    q: city,
                    appid: 'invalid_api_key',
                    units: 'metric'
                }
            }
        );
    }
}