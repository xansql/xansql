import { Model, XQL } from "xansql";

class InvoiceSchema extends Model {
  table = "invoices";
  schema = {
    id: XQL.id(),
    customer: XQL.string().min(2),
    amount: XQL.number().min(0),
    paid: XQL.boolean().default(false),
    createdAt: XQL.createdAt(),
  };
}

export default InvoiceSchema;
