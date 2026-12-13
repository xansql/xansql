# Elysia (Bun) + Xansql Example

Uses `./xansql/main/` with Elysia on Bun, forwarding `({ request }) => db.serve(request)` with PostgreSQL, query caching, and JSON exports.

## Run

```bash
bun install
bunx xql push
bun run dev
```
