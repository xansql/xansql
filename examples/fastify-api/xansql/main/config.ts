import PostgresDialect from "xansql/dialect/Postgres";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  dialect: PostgresDialect(process.env.DATABASE_URL!),
  cache: { ttl: 60_000 },
  realtime: true,
  bridge: {
    basepath: "/xansql",
    engine: "postgres",
    authorized: async (ctx, meta) => {
      if (meta?.action === "delete" || meta?.action === "update") {
        return ctx.headers.get("authorization") === `Bearer ${process.env.API_TOKEN}`;
      }
      return true;
    },
  },
};

export default config;
