import { Model, XQL } from "xansql";

class OrderSchema extends Model {
  table = "orders";
  schema = {
    id: XQL.id(),
    sku: XQL.string(),
    qty: XQL.number().min(1),
    total: XQL.number().min(0),
    createdAt: XQL.createdAt(),
  };
}

export default OrderSchema;
