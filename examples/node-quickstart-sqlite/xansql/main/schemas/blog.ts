import { Model, XQL } from "xansql";

export class UserSchema extends Model {
  table = "users";
  schema = {
    id: XQL.id(),
    name: XQL.string().min(2).seed("name"),
    email: XQL.email().unique(),
    password: XQL.password(true).transform(() => undefined),
    role: XQL.role(["admin", "member"] as const).default("member"),
    posts: XQL.many(PostSchema, "author"),
    createdAt: XQL.createdAt(),
  };

  beforeCreate(args: any) {
    if (args.data?.email) {
      args.data.email = String(args.data.email).trim().toLowerCase();
    }
    return args;
  }
}

export class PostSchema extends Model {
  table = "posts";
  schema = {
    id: XQL.id(),
    title: XQL.string().min(3).seed("sentence"),
    views: XQL.number().default(0),
    published: XQL.boolean().default(true),
    author: XQL.one(UserSchema).onDelete("CASCADE"),
    createdAt: XQL.createdAt(),
  };
}
