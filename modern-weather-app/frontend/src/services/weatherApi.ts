import axios from 'axios';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchCurrentWeather = async (location: string) => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                q: location,
                appid: API_KEY,
                units: 'metric',
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching current weather data');
    }
};

export const fetchWeatherForecast = async (location: string) => {
    try {
        const response = await axios.get(`${BASE_URL}/forecast`, {
            params: {
                q: location,
                appid: API_KEY,
                units: 'metric',
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching weather forecast data');
    }
};