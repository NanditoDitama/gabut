import { Request, Response } from 'express';
import * as openWeatherService from '../services/openWeatherService';

class WeatherController {
    async getCurrentWeather(req: Request, res: Response) {
        const { location } = req.query;

        if (!location) {
            return res.status(400).json({ error: 'Location is required' });
        }

        try {
            const weatherData = await (openWeatherService as any).getWeatherData(location as string);
            return res.status(200).json(weatherData);
        } catch (error) {
            return res.status(500).json({ error: 'Failed to fetch weather data' });
        }
    }

    async getForecast(req: Request, res: Response) {
        const { location } = req.query;

        if (!location) {
            return res.status(400).json({ error: 'Location is required' });
        }

        try {
            const forecastData = await (openWeatherService as any).getWeatherData(location as string, true);
            return res.status(200).json(forecastData);
        } catch (error) {
            return res.status(500).json({ error: 'Failed to fetch forecast data' });
        }
    }
}

export default WeatherController;