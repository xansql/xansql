# React + Vite SPA + Hono Backend Example

Uses `./xansql/main/` and Vite's `/xansql` proxy to connect a React SPA to a Node/Hono Xansql bridge with `XQL.file()` uploads and realtime SSE feeds.

## Run

```bash
npm install
npx xql push
npm run dev:api   # terminal 1 (port 3001)
npm run dev:web   # terminal 2 (port 5173)
```
