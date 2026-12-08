import {TELEGRAM_TOKEN} from "../token.mjs";

const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/getUpdates`);
const data = await response.json();

console.log(JSON.stringify(data, null, 2));
