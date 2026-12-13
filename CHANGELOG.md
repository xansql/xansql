# Changelog

## 1.2.3

- Added **Xansql Studio** (`npx xql studio` / `npx xansql studio`):
  - Live syntax-highlighted SQL editor with line numbers, `Tab` support, and `Xansql` code drawer
  - Multi-column sorting (`↑1`, `↓2`), column filter popovers, inline cell editing, and right-side inspect/edit/create drawer with `XQL.file()` uploads
  - Visual interactive ER diagram (draggable cards, SVG export, auto layout)
  - Divider-split **Migrations** diff preview & push schema flow
  - **Caches** configuration, live cached entries table (`Key`, `Model`, `Value` JSON modal, `TTL`, per-row `Purge`), and granular `db.purgeCache()` controls
  - Divider-split **Logs** view with one-click SQL execution in the **DATA** editor
- Added schema-driven Faker seeding (`XQLField.seed()` + `xql seed`)
- Added `Model.export()` (`csv`, `tsv`, `json`, `ndjson`, `sql`) returning Web `Response` with `trigger: true | false`
- Added schema-level `.transform()`, model/global lifecycle hooks, dynamic sharding, read replicas with write sync & quarantine recovery, automatic `idleTimeout`, query caching (`Memory`, `File`, `Redis`), encrypted `httpseal` browser bridge, and realtime SSE/WebSocket query buckets.
