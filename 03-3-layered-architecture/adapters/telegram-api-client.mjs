import {TELEGRAM_TOKEN} from "../../token.mjs";

const BASE_URL = `https://api.telegram.org/bot${TELEGRAM_TOKEN}`;

export const telegramApiClient = {
    async getUpdates(offset) {
        const response = await fetch(`${BASE_URL}/getUpdates?offset=${offset}`);
        const data = await response.json();
        return data.result ?? [];
    },

    async sendMessage(chatId, text) {
        await fetch(`${BASE_URL}/sendMessage`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({chat_id: chatId, text}),
        });
    },
};
