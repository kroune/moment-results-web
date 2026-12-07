# Моменты — public results

Read-only React viewer for a Telegram diary experiment. No admin UI, analytics, UI framework, photos, or embedded research data. Tests use synthetic fixtures only.

## Development

```sh
npm install
cp .env.example .env.local # optional
npm run dev
```

`VITE_API_BASE_URL` defaults to `http://localhost:8081`. The app requests `GET $VITE_API_BASE_URL/api/results/v1/snapshot` with `Authorization: Bearer <key>`. The key is entered in the UI, persisted in localStorage only after a successful response, and never placed in the URL or build environment.

Для проверки интерфейса без API откройте `http://localhost:5173/?demo=1` в dev-режиме. Загружается только синтетический снимок; запросы к API и сохранение ключа не выполняются. Параметр игнорируется в production.

A strict CSP allows scripts only from this site and API connections only to the configured origin. Configure CORS on the API for the deployed site.

## Checks and build

```sh
npm test
npm run build
npm run preview
```

Vite uses `base: './'`; all navigation uses hashes, so the build works below a GitHub Pages project path. The included workflow runs tests, builds, and deploys `dist`. Set the repository variable `VITE_API_BASE_URL` to the public API origin and enable GitHub Pages with **GitHub Actions** as its source.

JSON export preserves the full fetched snapshot. CSV is a flattened UTF-8 export of participants, entries, feedback, and messages. Photos are represented by placeholders because no photo endpoint exists.
