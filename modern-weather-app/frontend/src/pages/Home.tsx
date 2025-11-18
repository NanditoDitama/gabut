import React from 'react';
import WeatherCard from '../components/WeatherCard';
import SearchBar from '../components/SearchBar';
import { useWeather } from '../hooks/useWeather';

const Home: React.FC = () => {
    const { weatherData, fetchWeather } = useWeather();

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold mb-4">Weather App</h1>
            <SearchBar onSearch={fetchWeather} />
            {weatherData && <WeatherCard data={weatherData} />}
        </div>
    );
};

export default Home;