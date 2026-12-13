import SqliteDialect from "xansql/dialect/Sqlite";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  ...(typeof window === "undefined"
    ? { dialect: SqliteDialect("./xansql/main/main.sqlite") }
    : {}),
  realtime: true,
  bridge: {
    basepath: "/api/xansql",
    engine: "sqlite",
  },
};

export default config;
