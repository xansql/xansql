import { Model, XQL } from "xansql";

class NoteSchema extends Model {
  table = "notes";
  schema = {
    id: XQL.id(),
    title: XQL.string().min(1),
    body: XQL.string().default(""),
    createdAt: XQL.createdAt(),
  };
}

export default NoteSchema;
