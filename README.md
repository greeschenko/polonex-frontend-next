# polonex-frontend-next

Next.js 14 (Pages Router) + React 18 + TypeScript + **MUI v4**.
Мета — SSR для публічних SEO-сторінок; решта застосунку — CSR (як у SPA).

## Що вже є

SSR:
- `/` — landing (наявний `NewMain`, відрендерений на сервері)
- `/auctions` — список аукціонів (`/cdb3/procedures`)
- `/auctions/[id]` — картка аукціону (`/cdb3/procedures/{id}`)
- `/registry` — реєстр об'єктів
- `/registry/objects/[id]` — об'єкт реєстру
- `/sitemap.xml`, `/robots.txt`

CSR:
- `pages/[...slug].tsx` — catch-all, рендерить наявний React-застосунок
  (`src/legacy/App.js`) з `ssr: false`.

Службове:
- `/poc` — тестова сторінка MUI v4 (Button/Grid/TextField/Table/Dialog/DatePicker).

## Локальний запуск (поза Docker)

```bash
npm install --legacy-peer-deps
npm run dev          # http://localhost:3001
```

SSR-сторінки звертаються до API через `API_INTERNAL_URL`
(за замовчуванням `http://127.0.0.1/api` — dev nginx на :80).

```bash
API_INTERNAL_URL=http://127.0.0.1/api npm run dev
```

## Запуск у dev-стеку (Docker)

```bash
cd ../polonex-deploy
docker compose --env-file .env -f docker-compose.dev.yml --profile next up -d frontend-next nginx-next
# Next + nginx-next: http://localhost:8081
# SPA + nginx:       http://localhost:80
```

Перемикання між SPA та Next — на першому етапі ручне (окремі nginx-конфіги
`nginx/dev.conf` і `nginx/dev-next.conf`).

## Збірка

```bash
npm run build        # .next/standalone
```

Docker-образ: multi-stage, runtime — `node .next/standalone/server.js`.

## Структура

```
pages/            SSR-сторінки + CSR catch-all
lib/api.ts        серверний API-клієнт (SSR)
lib/guestConfig.ts
src/legacy/       копія поточного React-застосунку (CSR)
src/AuctionCardSSR.tsx  обгортка AuctionMini для SSR
```

## Обмеження (тимчасово)

- `typescript.ignoreBuildErrors: true` — legacy JS не TS-clean.
- `reactStrictMode: false` — MUI v4/JSS.
- MUI v4; апгрейд на v7 — окремий проєкт.
