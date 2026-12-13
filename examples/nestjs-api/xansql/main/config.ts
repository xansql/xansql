import PostgresDialect from "xansql/dialect/Postgres";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  dialect: PostgresDialect(process.env.DATABASE_URL!),
  cache: { ttl: 60_000 },
  realtime: true,
  bridge: {
    basepath: "/xansql",
    engine: "postgres",
  },
};

export default config;
