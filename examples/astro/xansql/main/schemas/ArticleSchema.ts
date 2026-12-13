import { Model, XQL } from "xansql";

class ArticleSchema extends Model {
  table = "articles";
  schema = {
    id: XQL.id(),
    title: XQL.string().min(2),
    published: XQL.boolean().default(true),
    createdAt: XQL.createdAt(),
  };
}

export default ArticleSchema;
