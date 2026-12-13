import SqliteDialect from "xansql/dialect/Sqlite";
import RedisCacheAdapter from "xansql/cache/Redis";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  dialect: SqliteDialect("./xansql/main/main.sqlite"),
  file: "./uploads",
  cache: process.env.REDIS_URL
    ? { ttl: 60_000, adapter: RedisCacheAdapter({ url: process.env.REDIS_URL }) }
    : { ttl: 60_000 },
  realtime: true,
  bridge: {
    basepath: "/xansql",
    engine: "sqlite",
    authorized: async (ctx, meta) => {
      if (meta?.action === "delete") {
        return ctx.headers.get("x-admin-token") === process.env.ADMIN_TOKEN;
      }
      return true;
    },
  },
};

export default config;
