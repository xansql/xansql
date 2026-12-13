import { Model, XQL } from "xansql";

class TodoSchema extends Model {
  table = "todos";
  schema = {
    id: XQL.id(),
    title: XQL.string().min(1),
    completed: XQL.boolean().default(false),
    createdAt: XQL.createdAt(),
  };
}

export default TodoSchema;
