import Xansql from "xansql";
import config from "./config";
import TaskSchema from "./schemas/TaskSchema";

const db = new Xansql(config);

export const TaskModel = db.model(TaskSchema);

export default db;
