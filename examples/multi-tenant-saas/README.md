# Multi-Tenant SaaS Sharding + Idle Connection Close Example

Uses `./xansql/main/` with dynamic per-tenant `shards.resolve`, `AsyncLocalStorage` isolation (`db.withShard()`), shard-isolated caching, and automatic `idleTimeout` cleanup.

## Run

```bash
npm install
npm start
```
