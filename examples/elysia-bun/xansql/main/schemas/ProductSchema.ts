import { Model, XQL } from "xansql";

class ProductSchema extends Model {
  table = "products";
  schema = {
    id: XQL.id(),
    name: XQL.string().min(2),
    sku: XQL.string().unique(),
    price: XQL.number().min(0),
    inStock: XQL.boolean().default(true),
    createdAt: XQL.createdAt(),
  };
}

export default ProductSchema;
