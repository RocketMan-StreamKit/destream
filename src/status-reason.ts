/** Localized string used in `status.Update({ message })`. */
export type StatusReason = { en: string; ru: string; uk: string };

/**
 * Localized status-bar reasons for the Destream addon (hover of the status icon).
 * Must never contain tokens, secrets or stack traces.
 */
export const STATUS_REASONS = {
  /** WebSocket could not be opened or the handshake failed. */
  connectFailed: {
    en: 'Could not connect to Destream. Check your network and the addon settings; retrying automatically',
    ru: 'Не удалось подключиться к Destream. Проверьте сеть и настройки аддона; повторим автоматически',
    uk: 'Не вдалося підключитися до Destream. Перевірте мережу та налаштування аддона; повторимо автоматично',
  },
  /** The server answered with an error (bad overlay/token). */
  serverError: {
    en: 'Destream reported an error. Check the key or link in the addon settings',
    ru: 'Destream вернул ошибку. Проверьте ключ или ссылку в настройках аддона',
    uk: 'Destream повернув помилку. Перевірте ключ або посилання в налаштуваннях аддона',
  },
  /** No messages or pongs for too long. */
  timeout: {
    en: 'Destream is not responding (timeout). Reconnecting',
    ru: 'Destream не отвечает (таймаут). Переподключение',
    uk: 'Destream не відповідає (тайм-аут). Перепідключення',
  },
  /** Connection was closed by the server or network. */
  closed: {
    en: 'Connection to Destream was closed. Reconnecting',
    ru: 'Соединение с Destream закрыто. Переподключение',
    uk: "З'єднання з Destream закрито. Перепідключення",
  },
} satisfies Record<string, StatusReason>;
