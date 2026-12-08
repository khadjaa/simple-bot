// Ошибки внешних API. Адаптеры только бросают их, текст для пользователя формирует use case.

export class NotFoundError extends Error {}      // город или валюта не найдены
export class UnavailableError extends Error {}   // сервис недоступен, таймаут, неожиданный ответ
export class NotConfiguredError extends Error {} // не задан ключ API
