import fs from "node:fs";
import path from "node:path";
import SqliteDialect from "xansql/dialect/Sqlite";
import type { XansqlConfig } from "xansql";

const dataDir = path.resolve("./xansql/main/tenants");
fs.mkdirSync(dataDir, { recursive: true });

const config: XansqlConfig = {
  dialect: SqliteDialect(path.join(dataDir, "shared.sqlite")),
  idleTimeout: 10 * 60_000,
  cache: { ttl: 30_000 },
  shards: {
    engine: "sqlite",
    resolve: async (tenantId) =>
      SqliteDialect(path.join(dataDir, `tenant-${String(tenantId)}.sqlite`)),
  },
};

export default config;
