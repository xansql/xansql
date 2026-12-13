import { Model, XQL } from "xansql";

class MessageSchema extends Model {
  table = "messages";
  schema = {
    id: XQL.id(),
    room: XQL.string().index(),
    sender: XQL.string(),
    body: XQL.string().min(1),
    createdAt: XQL.createdAt(),
  };
}

export default MessageSchema;
