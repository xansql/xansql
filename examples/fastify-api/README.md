# Fastify + Xansql Example

Uses `./xansql/main/` and `toRequest` / `toResponse` from `xanout/http` inside a Fastify raw-stream scope, plus bearer checks in `bridge.authorized` and `db.transaction()`.

## Run

```bash
npm install
npx xql push
npm run dev
```
