import PostgresDialect from "xansql/dialect/Postgres";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  ...(typeof window === "undefined"
    ? {
        dialect: PostgresDialect(process.env.DATABASE_URL!),
        file: "./uploads",
        cache: { ttl: 60_000 },
      }
    : {}),
  realtime: true,
  bridge: {
    basepath: "/api/xansql",
    engine: "postgres",
    authorized: async (ctx, meta) => {
      if (meta?.action === "delete") {
        return Boolean(ctx.headers.get("authorization"));
      }
      return true;
    },
  },
};

export default config;
