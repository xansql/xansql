import express from "express";
import { serve } from "xanix/server";
import { toRequest, toResponse } from "xanout/http";
import db, { PostModel } from "./xansql/main/index";

const app = express();
const port = 3000;

// 1. Xansql Bridge endpoint (must run before express.json() so raw RPC & file streams stay intact)
app.use("/xansql", async (req, res, next) => {
  const response = await db.serve(toRequest(req));
  if (response instanceof Response) {
    return toResponse(res, response);
  }
  next();
});

// 2. Server-only CSV export route
app.get("/api/posts/export", async (_req, res) => {
  const response = await PostModel.export({
    format: "csv",
    headers: { title: "Title", "author.name": "Author" },
    select: { id: true, title: true, author: { name: true } },
    order: { id: "desc" },
  });
  return toResponse(res, response);
});

// 3. Xanix SSR + React pages
app.use(serve);

app.listen(port, () => {
  console.log(`Xanix + Xansql running on http://localhost:${port}`);
});
