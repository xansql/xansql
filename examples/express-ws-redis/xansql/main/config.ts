import Redis from "ioredis";
import PostgresDialect from "xansql/dialect/Postgres";
import RedisCacheAdapter from "xansql/cache/Redis";
import type { XansqlConfig } from "xansql";

const redisUrl = process.env.REDIS_URL ?? "redis://127.0.0.1:6379";
const redisPub = new Redis(redisUrl);
const redisSub = new Redis(redisUrl);

const config: XansqlConfig = {
  dialect: PostgresDialect(process.env.DATABASE_URL!),
  cache: { ttl: 30_000, adapter: RedisCacheAdapter({ url: redisUrl }) },
  realtime: {
    transport: "ws",
    path: "/xansql/realtime",
    adapter: {
      publish: (channel, payload) => redisPub.publish(channel, payload).then(() => {}),
      subscribe: async (channel, handler) => {
        await redisSub.subscribe(channel);
        const onMsg = (ch: string, msg: string) => {
          if (ch === channel) handler(msg);
        };
        redisSub.on("message", onMsg);
        return () => {
          redisSub.off("message", onMsg);
          return redisSub.unsubscribe(channel).then(() => {});
        };
      },
    },
  },
  bridge: {
    basepath: "/xansql",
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
