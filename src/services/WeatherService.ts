import { config } from '../../config/env';
import { APIRequestContext } from '@playwright/test';

export class WeatherService {
    private request: APIRequestContext;
    private endpoint: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.endpoint = `${config.owm_url}/data/2.5/weather`;
    }

    async getWeatherByCity(city: string)
    {
        return await this.request.get(this.endpoint,
        {
            params:
            {
                q: city,
                appid: config.owm_key,
                units: 'metric'
            }
        });
    }    

    async getWeatherWithInvalidKey(city: string)
    {
        return await this.request.get(this.endpoint,
        {
            params:
            {
                q: city,
                appid: 'invalid_api_key',
                units: 'metric'
            }
        });
    }

}