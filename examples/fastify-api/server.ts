import Fastify from "fastify";
import { toRequest, toResponse } from "xanout/http";
import db, { OrderModel } from "./xansql/main/index";

const fastify = Fastify({ logger: true });

// Keep raw body stream untouched inside /xansql/* scope for httpseal + multipart uploads
fastify.register(async (scope) => {
  scope.removeAllContentTypeParsers();
  scope.addContentTypeParser("*", (_req, payload, done) => done(null, payload));

  scope.all("/xansql/*", async (request, reply) => {
    const webRes = await db.serve(toRequest(request.raw));
    reply.hijack();
    return toResponse(reply.raw, webRes);
  });
});

fastify.post<{ Body: { sku: string; qty: number; price: number } }>(
  "/api/orders",
  async (request) => {
    const { sku, qty, price } = request.body;
    return db.transaction(() =>
      OrderModel.create({
        data: { sku, qty, total: qty * price },
      }),
    );
  },
);

fastify.addHook("onClose", () => db.close());

await fastify.listen({ port: 3000, host: "0.0.0.0" });
