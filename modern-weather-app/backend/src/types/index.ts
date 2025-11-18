export interface WeatherData {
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

export interface Location {
    city: string;
    country: string;
}