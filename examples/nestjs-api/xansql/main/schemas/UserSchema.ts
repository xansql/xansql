import { Model, XQL } from "xansql";

class UserSchema extends Model {
  table = "users";
  schema = {
    id: XQL.id(),
    name: XQL.string().min(2),
    email: XQL.email().unique(),
    role: XQL.role(["admin", "member"] as const).default("member"),
    createdAt: XQL.createdAt(),
  };
}

export default UserSchema;
