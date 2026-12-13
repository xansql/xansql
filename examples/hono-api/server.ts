import { serve } from "@hono/node-server";
import { Hono } from "hono";
import db, { UserModel } from "./xansql/main/index";

const app = new Hono();

app.all("/xansql/*", (c) => db.serve(c.req.raw));

app.get("/api/users", async (c) => {
  const page = Number(c.req.query("page") ?? 1);
  return c.json(
    await UserModel.paginate({
      page,
      perpage: 20,
      order: { id: "desc" },
      cache: true,
    }),
  );
});

app.get("/api/users/export", (c) => {
  const format = (c.req.query("format") ?? "csv") as "csv" | "json" | "sql";
  return UserModel.export({ format, order: { id: "asc" } });
});

serve({ fetch: app.fetch, port: 3001 }, () => {
  console.log("Hono + Xansql listening on http://localhost:3001");
});
