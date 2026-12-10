# LIFEOS Bridge для Obsidian

## Установка
1. Создай `.obsidian/plugins/lifeos-bridge/` внутри Vault.
2. Скопируй `main.js` и `manifest.json` из этой папки.
3. Включи Community plugins и LIFEOS Bridge в настройках Obsidian.
4. Выполни команду **LIFEOS: create vault structure**.

## Возможности
- Создаёт структуру папок LIFEOS и главную заметку.
- Открывает главную заметку командой Obsidian.
- Принимает Markdown по `obsidian://lifeos-note`.
- Запись ограничена каталогом `LIFEOS/`; остальные файлы Vault не затрагиваются.

## Синхронизация
Для двусторонней синхронизации на настольном Chromium выбери папку Vault в экране «Второй мозг» LIFEOS. На Android/Telegram WebView используй Markdown-экспорт/импорт. Фоновая синхронизация в мобильном fallback не заявляется.
