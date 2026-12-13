import Xansql from "xansql";
import config from "./config";
import MessageSchema from "./schemas/MessageSchema";

const db = new Xansql(config);

export const MessageModel = db.model(MessageSchema);

export default db;
