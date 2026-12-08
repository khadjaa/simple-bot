import {telegramApiClient} from "../adapters/telegram-api-client.mjs";
import {frankfurterApiClient} from "../adapters/frankfurter-api-client.mjs";
import {NotFoundError} from "../adapters/external-api-errors.mjs";

const USAGE = "Формат: /convert <сумма> <валюта>, например /convert 100 EUR";
const MAX_AMOUNT = 1e12;

export const convertUseCase = {
    async execute({chatId, args}) {
        const parts = args.trim().split(/\s+/).filter(Boolean);
        if (parts.length !== 2) {
            return telegramApiClient.sendMessage(chatId, USAGE);
        }

        const [rawAmount, rawCurrency] = parts;
        const amount = Number(rawAmount.replace(",", "."));
        const currency = rawCurrency.toUpperCase();

        if (!Number.isFinite(amount) || amount <= 0 || amount > MAX_AMOUNT) {
            return telegramApiClient.sendMessage(chatId, `Сумма должна быть положительным числом. ${USAGE}`);
        }
        if (!/^[A-Z]{3}$/.test(currency)) {
            return telegramApiClient.sendMessage(chatId, `Валюта — трёхбуквенный код, например EUR. ${USAGE}`);
        }
        if (currency === "USD") {
            return telegramApiClient.sendMessage(chatId, `${amount} USD = ${amount} USD 🙂`);
        }

        try {
            const {rate, date} = await frankfurterApiClient.getRateToUsd(currency);
            const result = (amount * rate).toFixed(2);
            await telegramApiClient.sendMessage(chatId, `${amount} ${currency} = ${result} USD\n(курс ${rate} на ${date})`);
        } catch (error) {
            console.error("convert failed:", error);
            const text = error instanceof NotFoundError
                ? `Не знаю валюту «${currency}». Попробуйте, например, EUR, GBP, JPY.`
                : "Сервис курсов валют сейчас недоступен, попробуйте позже.";
            await telegramApiClient.sendMessage(chatId, text);
        }
    },
};
