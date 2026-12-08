// Регистрирует webhook в Telegram: node set-webhook.mjs https://<адрес-туннеля>
import * as secrets from "../token.mjs";
import {telegramApiClient} from "./adapters/telegram-api-client.mjs";

const tunnelUrl = process.argv[2];
if (!tunnelUrl?.startsWith("https://")) {
    console.error("Использование: node set-webhook.mjs https://<адрес-туннеля>");
    process.exit(1);
}

const url = `${tunnelUrl.replace(/\/$/, "")}/webhook`;
await telegramApiClient.setWebhook(url, secrets.WEBHOOK_SECRET);
console.log(`Webhook установлен: ${url}`);
