import Xansql from "xansql";
import config from "./config";
import UserSchema from "./schemas/UserSchema";

const db = new Xansql(config);

export const UserModel = db.model(UserSchema);

export default db;
