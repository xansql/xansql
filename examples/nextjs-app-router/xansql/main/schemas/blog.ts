import { Model, XQL } from "xansql";

export class UserSchema extends Model {
  table = "users";
  schema = {
    id: XQL.id(),
    name: XQL.name(),
    email: XQL.email().unique(),
    avatar: XQL.photo(5 * 1024 * 1024).nullable(),
    posts: XQL.many(PostSchema, "author"),
    createdAt: XQL.createdAt(),
  };
}

export class PostSchema extends Model {
  table = "posts";
  schema = {
    id: XQL.id(),
    title: XQL.string().min(3),
    published: XQL.boolean().default(true),
    cover: XQL.file(5 * 1024 * 1024).nullable(),
    author: XQL.one(UserSchema).onDelete("CASCADE"),
    createdAt: XQL.createdAt(),
  };
}
