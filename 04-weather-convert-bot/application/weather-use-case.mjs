import {telegramApiClient} from "../adapters/telegram-api-client.mjs";
import {weatherApiClient} from "../adapters/weather-api-client.mjs";
import {NotConfiguredError, NotFoundError} from "../adapters/external-api-errors.mjs";

export const weatherUseCase = {
    async execute({chatId, args}) {
        const city = args.trim();
        if (!city) {
            return telegramApiClient.sendMessage(chatId, "Укажите город: /weather Минск");
        }

        try {
            const w = await weatherApiClient.getCurrentWeather(city);
            await telegramApiClient.sendMessage(chatId, [
                `🌍 ${w.city}, ${w.country}`,
                `${w.condition}, ${w.temperatureC}°C (ощущается как ${w.feelsLikeC}°C)`,
                `💧 Влажность: ${w.humidity}%`,
                `💨 Ветер: ${w.windKph} км/ч`,
            ].join("\n"));
        } catch (error) {
            console.error("weather failed:", error);
            let text = "Сервис погоды сейчас недоступен, попробуйте позже.";
            if (error instanceof NotFoundError) text = `Не нашёл город «${city}». Проверьте название.`;
            if (error instanceof NotConfiguredError) text = "Погода пока не настроена: нет ключа WeatherAPI.";
            await telegramApiClient.sendMessage(chatId, text);
        }
    },
};
