import { Injectable, OnModuleDestroy } from "@nestjs/common";
import db, { UserModel } from "../xansql/main/index.js";

@Injectable()
export class XansqlService implements OnModuleDestroy {
  readonly db = db;
  readonly UserModel = UserModel;

  async onModuleDestroy() {
    await this.db.close();
  }
}
