# Xansql Roadmap

## Shipped (`v1.2.x` — Open Source / MIT Core)

- [x] Zero-codegen `Model` & `XQL` schema engine for SQLite, MySQL, and PostgreSQL
- [x] Composable relations (`XQL.one()`, `XQL.many()`), nested reads/writes, and referential actions
- [x] Diff-based migrations (`npx xql migrate` with `--rollback`, `--status`, `--force`) and `npx xql push`
- [x] `AsyncLocalStorage` transactions with nested savepoints
- [x] Query caching (`Memory`, `File`, `Redis`) with relation-aware invalidation and `db.purgeCache()`
- [x] Dynamic sharding (`exact`, `hash`, `resolve`, `db.withShard()`) and `idleTimeout` auto-close
- [x] Read replicas (`round-robin`, `random`, `{ primary: true }`, write sync, quarantine & `db.syncReplicas()`)
- [x] Schema-level `.transform()`, model & global lifecycle hooks
- [x] Encrypted browser RPC bridge (`httpseal`), chunked `XQL.file()` uploads, and Realtime SSE/WebSocket buckets
- [x] Streaming Web `Response` `Model.export()` (`csv`, `tsv`, `json`, `ndjson`, `sql`) & Faker `xql seed`
- [x] Built-in local **Xansql Studio** (`npx xql studio`) with Live SQL Editor, Xansql Code Drawer, ER Diagram, Migrations Diff, Cache Entries Table, and Query Logs Execution

---

## Upcoming (`@xansql/pro` & Studio Pro)

- [ ] **Cloud File Storage Drivers:** Plug-and-play `s3Storage()`, `r2Storage()`, and `gcsStorage()` for `XQL.file()`
- [ ] **Distributed Realtime & Edge Cache:** Built-in `redisPubSub()` realtime adapter, Upstash HTTP Redis, and L1+L2 hybrid caching
- [ ] **Edge & Serverless Dialects:** Official adapters for Turso (libSQL), Neon, PlanetScale, and Cloudflare D1
- [ ] **Security & Compliance:** Field-level encryption (`XQL.encrypted()`), Bridge Row-Level Security (RLS), rate/cost guards, and immutable Audit Trail
- [ ] **Studio Pro & CLI Ops:** Multi-Connection Manager, Production Read-Only Safe Mode, Slow Query Profiler + `EXPLAIN` & Index Advisor, AI SQL/Xansql Assistant, `xql backup` / `restore` (S3/R2), and Hosted Team Studio (`xql studio tunnel`)
