import React from 'react';
import { useWeather } from '../hooks/useWeather';
import WeatherCard from '../components/WeatherCard';

const Forecast: React.FC = () => {
    const { forecastData, loading, error } = useWeather();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error fetching forecast: {error.message}</div>;
    }

    return (
        <div className="forecast-container">
            <h1 className="text-2xl font-bold">Weather Forecast</h1>
            <div className="forecast-cards">
                {forecastData.map((day, index) => (
                    <WeatherCard key={index} data={day} />
                ))}
            </div>
        </div>
    );
};

export default Forecast;