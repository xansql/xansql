# Xansql Framework & Feature Examples

All CLI-ready examples follow Xansql's standard `./xansql/<db>/` directory convention (`npx xql init`, `npx xql push`, `npx xql migrate`, `npx xql seed`, `npx xql studio`):

```text
your-app/
├── xansql/
│   └── main/
│       ├── config.ts
│       ├── index.ts
│       └── schemas/
│           └── *.ts
└── ...framework files
```

Because `db.serve(request: Request)` uses Web Standard `Request` / `Response`, Web-native frameworks forward requests in one line, while Node HTTP frameworks (`Express`, `NestJS`, `Xanix`) can use `toRequest` / `toResponse` from `xanout/http` directly.

## Local Postgres / MySQL / Redis via Docker

Start PostgreSQL 16, MySQL 8.4, and Redis 7 in one command before running server examples:

```bash
docker compose -f examples/docker-compose.yml up -d
```

Each server example includes a `.env.example` pre-configured for the compose credentials above.

## Index

| Example | Stack | Key Features Covered |
|---|---|---|
| [xanix-fullstack](./xanix-fullstack) | Xanix + Express + React + SQLite | Official `xansql/main/`, `xanix/server`, `xanout/http`, Bridge, SSE, `XQL.file()`, Export |
| [nextjs-app-router](./nextjs-app-router) | Next.js App Router + Postgres | Full app (`layout.tsx`, `page.tsx`, API routes), `xansql/main/`, Bridge, Uploads, SSE, Export |
| [node-quickstart-sqlite](./node-quickstart-sqlite) | Node.js + SQLite | Runnable CLI-layout script: Relations, `.transform()`, `beforeCreate` hook, Transactions, CSV Export |
| [ecommerce-transactions](./ecommerce-transactions) | Node.js + SQLite | Atomic checkout `db.transaction()`, stock rollback safety, multi-table relations, `aggregate()` |
| [react-vite-spa](./react-vite-spa) | React (Vite) + Hono API | Separate SPA + Vite `/xansql` proxy, `xansql/main/`, `XQL.file()` uploads, SSE live feed |
| [hono-api](./hono-api) | Hono + SQLite / Redis | 1-line `db.serve(c.req.raw)`, `xansql/main/`, `Model.export()`, `RedisCacheAdapter`, Auth guard |
| [bun-serve](./bun-serve) | Bun (`Bun.serve`) + SQLite | Native Fetch handler, `xansql/main/`, SSE realtime, CSV export |
| [elysia-bun](./elysia-bun) | Elysia (Bun) + Postgres | `({ request }) => db.serve(request)`, `xansql/main/`, Query Cache, JSON export |
| [express-ws-redis](./express-ws-redis) | Express + WebSocket + Redis | `toRequest`/`toResponse`, `attachWebSocket()`, Redis Cache & Pub/Sub, `bridge.authorized`, Export |
| [fastify-api](./fastify-api) | Fastify + Postgres | Fastify raw-stream `/xansql/*` scope, `xansql/main/`, Bearer auth, `db.transaction()` |
| [nestjs-api](./nestjs-api) | NestJS + Postgres | `XansqlModule` DI wrapping `xansql/main/`, `toRequest`/`toResponse`, `OnModuleDestroy` |
| [sveltekit](./sveltekit) | SvelteKit + SQLite | `+server.ts` -> `db.serve(request)`, `xansql/main/`, Svelte 5 `$effect` SSE live state |
| [nuxt-vue](./nuxt-vue) | Nuxt 3 (Nitro) + Vue 3 | `toWebRequest(event)` -> `db.serve()`, `xansql/main/`, Vue 3 realtime SSE |
| [remix-react-router](./remix-react-router) | Remix / React Router v7 | `loader` & `action` splat route -> `db.serve()`, `xansql/main/`, live React UI |
| [astro](./astro) | Astro + SQLite | `ALL` API route -> `db.serve()`, SSR queries from `xansql/main/` |
| [multi-tenant-saas](./multi-tenant-saas) | Node.js + Shards + Replicas | Dynamic `shards.resolve`, `db.withShard()`, `idleTimeout`, Shard-isolated Cache |
