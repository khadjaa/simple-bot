import {TELEGRAM_TOKEN} from "../../token.mjs";

const BASE_URL = `https://api.telegram.org/bot${TELEGRAM_TOKEN}`;

export const telegramApiClient = {
    async setWebhook(url, secretToken) {
        const response = await fetch(`${BASE_URL}/setWebhook`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({url, secret_token: secretToken, allowed_updates: ["message"]}),
            signal: AbortSignal.timeout(10_000),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.ok) throw new Error(`Telegram setWebhook: ${data?.description ?? response.status}`);
    },

    async sendMessage(chatId, text) {
        const response = await fetch(`${BASE_URL}/sendMessage`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({chat_id: chatId, text}),
            signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok) throw new Error(`Telegram sendMessage: HTTP ${response.status}`);
    },
};
