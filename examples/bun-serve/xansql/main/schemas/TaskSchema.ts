import { Model, XQL } from "xansql";

class TaskSchema extends Model {
  table = "tasks";
  schema = {
    id: XQL.id(),
    title: XQL.string().min(1),
    done: XQL.boolean().default(false),
    createdAt: XQL.createdAt(),
  };
}

export default TaskSchema;
