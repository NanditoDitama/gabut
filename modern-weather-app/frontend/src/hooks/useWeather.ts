import { useState, useEffect } from 'react';
import { fetchWeatherData } from '../services/weatherApi';
import { WeatherData } from '../types/weather';

const useWeather = (location: string) => {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getWeatherData = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchWeatherData(location);
                setWeatherData(data);
            } catch (err) {
                setError('Failed to fetch weather data');
            } finally {
                setLoading(false);
            }
        };

        if (location) {
            getWeatherData();
        }
    }, [location]);

    return { weatherData, loading, error };
};

export default useWeather;