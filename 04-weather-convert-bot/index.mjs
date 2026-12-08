import {serve} from "@hono/node-server";
import {telegramWebhook} from "./presentation/telegram-webhook.mjs";

const port = Number(process.env.PORT ?? 3000);

serve({fetch: telegramWebhook.fetch, port});
console.log(`Bot started, webhook: POST http://localhost:${port}/webhook`);
