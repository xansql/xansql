import Xansql from "xansql";
import config from "./config";
import { OrderItemSchema, OrderSchema, ProductSchema } from "./schemas/shop";

const db = new Xansql(config);

export const ProductModel = db.model(ProductSchema);
export const OrderModel = db.model(OrderSchema);
export const OrderItemModel = db.model(OrderItemSchema);

export default db;
