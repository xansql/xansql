import { All, Controller, Get, Req, Res } from "@nestjs/common";
import type { Request as ExpressReq, Response as ExpressRes } from "express";
import { toRequest, toResponse } from "xanout/http";
import { XansqlService } from "./xansql.service.js";

@Controller()
export class XansqlController {
  constructor(private readonly xansql: XansqlService) {}

  @All("xansql/*")
  async bridge(@Req() req: ExpressReq, @Res() res: ExpressRes) {
    const webRes = await this.xansql.db.serve(toRequest(req));
    return toResponse(res, webRes);
  }

  @Get("api/users")
  listUsers() {
    return this.xansql.UserModel.find({ order: { id: "desc" }, cache: true });
  }
}
