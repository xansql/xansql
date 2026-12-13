import { serve } from "@hono/node-server";
import { Hono } from "hono";
import db from "./xansql/main/index";

const app = new Hono();
app.all("/xansql/*", (c) => db.serve(c.req.raw));

serve({ fetch: app.fetch, port: 3001 }, () => {
  console.log("Xansql Bridge API running at http://localhost:3001");
});
