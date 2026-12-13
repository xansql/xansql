import SqliteDialect from "xansql/dialect/Sqlite";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  ...(typeof window === "undefined"
    ? {
        dialect: SqliteDialect("./xansql/main/main.sqlite"),
        file: "./uploads",
        cache: { ttl: 60_000 },
      }
    : {}),
  realtime: true,
  bridge: {
    basepath: "/xansql",
    engine: "sqlite",
  },
};

export default config;
