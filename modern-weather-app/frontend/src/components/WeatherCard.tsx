import React from 'react';
export interface WeatherData {
    city: string;
    description: string;
    temperature: number;
    humidity: number;
    windSpeed: number;
}

interface WeatherCardProps {
    weather: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-bold">{weather.city}</h2>
            <p className="text-gray-600">{weather.description}</p>
            <p className="text-2xl font-semibold">{weather.temperature}°C</p>
            <p className="text-gray-500">Humidity: {weather.humidity}%</p>
            <p className="text-gray-500">Wind Speed: {weather.windSpeed} m/s</p>
        </div>
    );
};

export default WeatherCard;