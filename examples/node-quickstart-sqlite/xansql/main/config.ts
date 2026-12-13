import SqliteDialect from "xansql/dialect/Sqlite";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  dialect: SqliteDialect(":memory:"),
  cache: { ttl: 30_000 },
};

export default config;
