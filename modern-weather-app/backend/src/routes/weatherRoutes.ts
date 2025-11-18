import { Router, Request, Response } from 'express';
import WeatherController from '../controllers/weatherController';

const router = Router();
const weatherController = new WeatherController();

router.get('/current', (req: Request, res: Response) => weatherController.getCurrentWeather(req, res));
router.get('/forecast', (req: Request, res: Response) => (weatherController as any).getWeatherForecast(req, res));
export default router;