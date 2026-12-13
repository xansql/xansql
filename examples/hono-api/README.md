# Hono + Xansql API Example

Uses `./xansql/main/` with Web Standard `db.serve(c.req.raw)`, `Model.export()` returning a downloadable `Response`, `bridge.authorized`, SSE realtime, and optional `RedisCacheAdapter`.

## Run

```bash
npm install
npx xql push
npm run dev
```
