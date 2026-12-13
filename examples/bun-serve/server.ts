import db, { TaskModel } from "./xansql/main/index";

Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname.startsWith("/xansql")) {
      return db.serve(req);
    }

    if (url.pathname === "/api/tasks/export") {
      return TaskModel.export({ format: "csv", order: { id: "asc" } });
    }

    if (url.pathname === "/api/tasks" && req.method === "GET") {
      return Response.json(await TaskModel.find({ order: { id: "desc" } }));
    }

    return new Response("Bun + Xansql running", { status: 200 });
  },
});

console.log("Bun server running at http://localhost:3000");
