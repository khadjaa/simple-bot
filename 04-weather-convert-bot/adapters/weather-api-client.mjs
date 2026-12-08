import * as secrets from "../../token.mjs";
import {NotConfiguredError, NotFoundError, UnavailableError} from "./external-api-errors.mjs";

const BASE_URL = "https://api.weatherapi.com/v1";
const NO_MATCHING_LOCATION = 1006;

export const weatherApiClient = {
    async getCurrentWeather(city) {
        const key = secrets.WEATHER_API_KEY;
        if (!key) throw new NotConfiguredError("WEATHER_API_KEY не задан в token.mjs");

        const url = `${BASE_URL}/current.json?key=${encodeURIComponent(key)}&q=${encodeURIComponent(city)}&lang=ru`;

        let response;
        try {
            response = await fetch(url, {signal: AbortSignal.timeout(10_000)});
        } catch (error) {
            throw new UnavailableError(`WeatherAPI не отвечает: ${error.message}`);
        }

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            if (data?.error?.code === NO_MATCHING_LOCATION) throw new NotFoundError(city);
            throw new UnavailableError(`WeatherAPI: HTTP ${response.status}, код ${data?.error?.code}`);
        }
        if (!data?.location || !data?.current) throw new UnavailableError("WeatherAPI: неожиданный формат ответа");

        return {
            city: data.location.name,
            country: data.location.country,
            temperatureC: data.current.temp_c,
            feelsLikeC: data.current.feelslike_c,
            condition: data.current.condition?.text,
            humidity: data.current.humidity,
            windKph: data.current.wind_kph,
        };
    },
};
