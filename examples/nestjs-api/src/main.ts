import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { XansqlModule } from "./xansql.module.js";

async function bootstrap() {
  const app = await NestFactory.create(XansqlModule, { bodyParser: false });
  app.enableShutdownHooks();
  await app.listen(3000);
  console.log("NestJS + Xansql running on http://localhost:3000");
}

bootstrap();
