import { Global, Module } from "@nestjs/common";
import { XansqlController } from "./xansql.controller.js";
import { XansqlService } from "./xansql.service.js";

@Global()
@Module({
  controllers: [XansqlController],
  providers: [XansqlService],
  exports: [XansqlService],
})
export class XansqlModule {}

