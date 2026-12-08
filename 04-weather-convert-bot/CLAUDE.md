# 3-слойная архитектура бота

- `presentation/` — вход: принимает webhook от Telegram (Hono), превращает их в простые данные и вызывает use case. Логики нет.
- `application/` — бизнес-логика (use cases). Ничего не знает о формате апдейтов Telegram.
- `adapters/` — работа с внешним миром (Telegram HTTP API). Логики нет.
- `index.mjs` — точка входа, запускает presentation.

Зависимости направлены внутрь: presentation → application → adapters. Один use case — один файл `*-use-case.mjs`.
