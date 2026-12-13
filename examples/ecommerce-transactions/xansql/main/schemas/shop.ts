import { Model, XQL } from "xansql";

export class ProductSchema extends Model {
  table = "products";
  schema = {
    id: XQL.id(),
    sku: XQL.string().unique(),
    name: XQL.string().min(2),
    price: XQL.number().min(0),
    stock: XQL.number().min(0).default(0),
    items: XQL.many(OrderItemSchema, "product"),
  };
}

export class OrderSchema extends Model {
  table = "orders";
  schema = {
    id: XQL.id(),
    customerEmail: XQL.email(),
    status: XQL.role(["pending", "paid", "cancelled"] as const).default("paid"),
    total: XQL.number().min(0),
    items: XQL.many(OrderItemSchema, "order"),
    createdAt: XQL.createdAt(),
  };
}

export class OrderItemSchema extends Model {
  table = "order_items";
  schema = {
    id: XQL.id(),
    qty: XQL.number().min(1),
    unitPrice: XQL.number().min(0),
    order: XQL.one(OrderSchema).onDelete("CASCADE"),
    product: XQL.one(ProductSchema).onDelete("RESTRICT"),
  };
}
