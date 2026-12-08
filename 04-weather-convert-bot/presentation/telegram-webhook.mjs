import {Hono} from "hono";
import * as secrets from "../../token.mjs";
import {startUseCase} from "../application/start-use-case.mjs";
import {weatherUseCase} from "../application/weather-use-case.mjs";
import {convertUseCase} from "../application/convert-use-case.mjs";
import {unknownCommandUseCase} from "../application/unknown-command-use-case.mjs";
import {parseCommand} from "./parse-command.mjs";

const useCases = {
    "/start": startUseCase,
    "/weather": weatherUseCase,
    "/convert": convertUseCase,
};

async function handleUpdate(update) {
    const chatId = update?.message?.chat?.id;
    const text = update?.message?.text;
    if (!chatId || !text) return;

    const {command, args} = parseCommand(text);
    const useCase = useCases[command] ?? unknownCommandUseCase;

    try {
        await useCase.execute({chatId, args});
    } catch (error) {
        console.error(`${command} failed:`, error);
    }
}

export const telegramWebhook = new Hono();

telegramWebhook.post("/webhook", async (c) => {
    // Если задан секрет, принимаем только запросы с ним (Telegram присылает его в заголовке).
    const secret = secrets.WEBHOOK_SECRET;
    if (secret && c.req.header("X-Telegram-Bot-Api-Secret-Token") !== secret) {
        return c.text("forbidden", 403);
    }

    const update = await c.req.json().catch(() => null);
    if (!update) return c.text("bad request", 400);

    // Сразу отвечаем 200, иначе Telegram будет повторять апдейт. Обработка идёт в фоне.
    console.log("update", update.update_id);
    handleUpdate(update).catch((error) => console.error("update failed:", error));
    return c.text("ok");
});
