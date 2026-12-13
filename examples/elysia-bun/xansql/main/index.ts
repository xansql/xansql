import Xansql from "xansql";
import config from "./config";
import ProductSchema from "./schemas/ProductSchema";

const db = new Xansql(config);

export const ProductModel = db.model(ProductSchema);

export default db;
