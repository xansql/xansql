import { Model, XQL } from "xansql";

class TicketSchema extends Model {
  table = "tickets";
  schema = {
    id: XQL.id(),
    subject: XQL.string().min(2),
    status: XQL.role(["open", "closed"] as const).default("open"),
    createdAt: XQL.createdAt(),
  };
}

export default TicketSchema;
