import axios from 'axios';
import { WeatherData } from '../types/index';

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getCurrentWeather = async (city: string): Promise<WeatherData> => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching current weather data');
    }
};

export const getWeatherForecast = async (city: string): Promise<WeatherData[]> => {
    try {
        const response = await axios.get(`${BASE_URL}/forecast`, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });
        return response.data.list;
    } catch (error) {
        throw new Error('Error fetching weather forecast data');
    }
};