import Xansql from "xansql";
import config from "./config";
import TodoSchema from "./schemas/TodoSchema";

const db = new Xansql(config);

export const TodoModel = db.model(TodoSchema);

export default db;
