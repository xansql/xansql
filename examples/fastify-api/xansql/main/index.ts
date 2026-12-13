import Xansql from "xansql";
import config from "./config";
import OrderSchema from "./schemas/OrderSchema";

const db = new Xansql(config);

export const OrderModel = db.model(OrderSchema);

export default db;
