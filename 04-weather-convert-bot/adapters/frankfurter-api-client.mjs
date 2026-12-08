import {NotFoundError, UnavailableError} from "./external-api-errors.mjs";

const BASE_URL = "https://api.frankfurter.dev/v1";

export const frankfurterApiClient = {
    // Курс: сколько долларов стоит 1 единица валюты currency.
    async getRateToUsd(currency) {
        let response;
        try {
            response = await fetch(`${BASE_URL}/latest?base=${encodeURIComponent(currency)}&symbols=USD`, {
                signal: AbortSignal.timeout(10_000),
            });
        } catch (error) {
            throw new UnavailableError(`Frankfurter не отвечает: ${error.message}`);
        }

        if (response.status === 404) throw new NotFoundError(currency);
        if (!response.ok) throw new UnavailableError(`Frankfurter: HTTP ${response.status}`);

        const data = await response.json().catch(() => null);
        const rate = data?.rates?.USD;
        if (typeof rate !== "number") throw new UnavailableError("Frankfurter: неожиданный формат ответа");

        return {rate, date: data.date};
    },
};
