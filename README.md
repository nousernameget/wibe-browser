# Wibe Browser

Простой desktop-браузер на базе Chromium с использованием Electron.

## Возможности

- Кнопки: назад, вперёд, обновить.
- Адресная строка с поддержкой URL и поисковых запросов.
- Строка статуса с текущим URL и состоянием загрузки.
- Сборка Windows `.exe` инсталляторов (онлайн и офлайн).
- Автопубликация `setup.exe` файлов в GitHub Release.
- Простой компилятор-команда для сборки всего проекта.

## Запуск

```bash
npm install
npm start
```

## Проверка JS-синтаксиса

```bash
npm run check
```

## Простой компилятор (одной командой)

Скрипт `scripts/compile-all.js` собирает всё последовательно: проверка + нужные инсталляторы.

```bash
npm run compile
```

Доступны режимы:

```bash
npm run compile:offline
npm run compile:online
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

## Публикация setup.exe в GitHub Release

В репозитории добавлен workflow `.github/workflows/release-windows-installers.yml`.

Как использовать:

1. Создайте тег и GitHub Release (тип события `published`).
2. GitHub Actions на `windows-latest` соберёт:
   - офлайн `Setup*.exe`;
   - онлайн `Web Setup*.exe`.
3. Оба `.exe` автоматически прикрепятся к этому Release.

## Кастомный URL для загрузки Chromium

Можно указать собственный URL архива Chromium через переменную окружения:

```bash
CHROMIUM_DOWNLOAD_URL="https://.../chrome-win64.zip" npm run download:chromium
```
