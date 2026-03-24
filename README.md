# Wibe Browser

Простой desktop-браузер на базе Chromium с использованием Electron.

## Возможности

- Кнопки: назад, вперёд, обновить.
- Адресная строка с поддержкой URL и поисковых запросов.
- Строка статуса с текущим URL и состоянием загрузки.
- Сборка Windows `.exe` инсталляторов (онлайн и офлайн).

## Запуск

```bash
npm install
npm start
```

## Проверка JS-синтаксиса

```bash
npm run check
```

## Сборка инсталляторов для Windows

### 1) Офлайн инсталлятор (.exe)

Скачивает Chromium в локальную папку `build/chromium`, затем упаковывает всё в NSIS installer.

```bash
npm run build:win-offline
```

### 2) Онлайн инсталлятор (.exe)

Собирает web installer (NSIS Web). Если папки Chromium нет в пакете, во время установки инсталлятор автоматически скачает архив Chromium и распакует его в `resources/chromium`.

```bash
npm run build:win-online
```

### 3) Оба варианта

```bash
npm run build:win
```

## Кастомный URL для загрузки Chromium

Можно указать собственный URL архива Chromium через переменную окружения:

```bash
CHROMIUM_DOWNLOAD_URL="https://.../chrome-win64.zip" npm run download:chromium
```
