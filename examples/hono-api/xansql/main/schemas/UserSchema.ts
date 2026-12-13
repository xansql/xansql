import { Model, XQL } from "xansql";

class UserSchema extends Model {
  table = "users";
  schema = {
    id: XQL.id(),
    name: XQL.string().min(2),
    email: XQL.email().unique(),
    role: XQL.role(["admin", "member"] as const).default("member"),
    avatar: XQL.file().maxSize(5 * 1024 * 1024).nullable(),
    createdAt: XQL.createdAt(),
  };
}

export default UserSchema;
