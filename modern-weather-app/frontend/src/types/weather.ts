export interface Weather {
    temperature: number;
    humidity: number;
    windSpeed: number;
    description: string;
    icon: string;
}

export interface Forecast {
    date: string;
    temperature: {
        min: number;
        max: number;
    };
    humidity: number;
    windSpeed: number;
    description: string;
    icon: string;
}

export interface WeatherResponse {
    current: Weather;
    forecast: Forecast[];
}