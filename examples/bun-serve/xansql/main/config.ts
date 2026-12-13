import SqliteDialect from "xansql/dialect/Sqlite";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  dialect: SqliteDialect("./xansql/main/main.sqlite"),
  realtime: true,
  bridge: {
    basepath: "/xansql",
    engine: "sqlite",
  },
};

export default config;
