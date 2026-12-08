import {telegramApiClient} from "../adapters/telegram-api-client.mjs";

export const startUseCase = {
    async execute({chatId}) {
        await telegramApiClient.sendMessage(chatId, [
            "👋 Привет! Я умею:",
            "",
            "/weather <город> — погода сейчас, например /weather Минск",
            "/convert <сумма> <валюта> — перевод в доллары США, например /convert 100 EUR",
        ].join("\n"));
    },
};
