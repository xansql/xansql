import http from "node:http";
import express from "express";
import { toRequest, toResponse } from "xanout/http";
import db, { MessageModel } from "./xansql/main/index";

const app = express();
const server = http.createServer(app);

// Attach WebSocket upgrade handler onto Express's HTTP server
await db.attachWebSocket(server, { path: "/xansql/realtime" });

// Forward /xansql requests before express.json() so raw RPC & file streams stay intact
app.use("/xansql", async (req, res, next) => {
  const response = await db.serve(toRequest(req));
  if (response instanceof Response) {
    return toResponse(res, response);
  }
  next();
});

app.use(express.json());

app.get("/api/messages/export", async (_req, res) => {
  const response = await MessageModel.export({ format: "csv", order: { id: "asc" } });
  return toResponse(res, response);
});

server.listen(3000, () => {
  console.log("Express + Xansql WebSocket server on http://localhost:3000");
});
