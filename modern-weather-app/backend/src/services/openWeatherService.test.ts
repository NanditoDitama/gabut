import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { getCurrentWeather, getWeatherForecast } from './openWeatherService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Since we're mocking the whole module, we need to provide an implementation for isAxiosError
mockedAxios.isAxiosError.mockImplementation((payload): payload is AxiosError => {
    return payload != null && (payload as AxiosError).isAxiosError === true;
});


const createAxiosError = (message: string, code: string): AxiosError => {
    const error = new Error(message) as AxiosError;
    error.isAxiosError = true;
    error.code = code;
    error.response = {
        data: {},
        status: parseInt(code, 10),
        statusText: message,
        headers: {},
        config: {} as AxiosRequestConfig,
    };
    return error;
};


describe('OpenWeatherService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getCurrentWeather', () => {
        it('should throw the original error on API failure', async () => {
            const errorMessage = 'Request failed with status code 404';
            const error = createAxiosError(errorMessage, '404');
            mockedAxios.get.mockRejectedValue(error);

            await expect(getCurrentWeather('London')).rejects.toThrow(errorMessage);
        });
    });

    describe('getWeatherForecast', () => {
        it('should throw the original error on API failure', async () => {
            const errorMessage = 'Request failed with status code 404';
            const error = createAxiosError(errorMessage, '404');
            mockedAxios.get.mockRejectedValue(error);

            await expect(getWeatherForecast('London')).rejects.toThrow(errorMessage);
        });
    });
});
