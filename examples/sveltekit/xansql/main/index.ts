import Xansql from "xansql";
import config from "./config";
import NoteSchema from "./schemas/NoteSchema";

const db = new Xansql(config);

export const NoteModel = db.model(NoteSchema);

export default db;
