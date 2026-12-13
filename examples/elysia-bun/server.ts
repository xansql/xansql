import { Elysia } from "elysia";
import db, { ProductModel } from "./xansql/main/index";

const app = new Elysia()
  .all("/xansql/*", ({ request }) => db.serve(request))
  .get("/api/products", () =>
    ProductModel.find({
      where: { inStock: true },
      order: { id: "desc" },
      cache: true,
    }),
  )
  .get("/api/products/export", () =>
    ProductModel.export({ format: "json", order: { id: "asc" } }),
  )
  .listen(3000);

console.log(`Elysia + Xansql running at ${app.server?.hostname}:${app.server?.port}`);
