import Xansql from "xansql";
import config from "./config";
import { PostSchema, UserSchema } from "./schemas/blog";

const db = new Xansql(config);

export const UserModel = db.model(UserSchema);
export const PostModel = db.model(PostSchema);

export default db;
