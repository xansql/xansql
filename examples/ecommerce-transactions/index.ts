import db, { OrderItemModel, OrderModel, ProductModel } from "./xansql/main/index";

async function setupSchema() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS "products" (
      "id" INTEGER PRIMARY KEY AUTOINCREMENT,
      "sku" TEXT NOT NULL UNIQUE,
      "name" TEXT NOT NULL,
      "price" REAL NOT NULL,
      "stock" INTEGER NOT NULL DEFAULT 0
    )
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS "orders" (
      "id" INTEGER PRIMARY KEY AUTOINCREMENT,
      "customerEmail" TEXT NOT NULL,
      "status" TEXT NOT NULL DEFAULT 'paid',
      "total" REAL NOT NULL,
      "createdAt" TEXT NOT NULL
    )
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS "order_items" (
      "id" INTEGER PRIMARY KEY AUTOINCREMENT,
      "qty" INTEGER NOT NULL,
      "unitPrice" REAL NOT NULL,
      "order" INTEGER NOT NULL REFERENCES "orders"("id") ON DELETE CASCADE,
      "product" INTEGER NOT NULL REFERENCES "products"("id") ON DELETE RESTRICT
    )
  `);
}

async function checkout(
  customerEmail: string,
  cart: Array<{ productId: number; qty: number }>,
) {
  return db.transaction(async () => {
    let total = 0;
    const lineItems: Array<{ productId: number; qty: number; unitPrice: number }> = [];

    for (const item of cart) {
      const product = await ProductModel.findById(item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);
      if (product.stock < item.qty) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      await ProductModel.update({
        where: { id: product.id },
        data: { stock: product.stock - item.qty },
      });

      total += product.price * item.qty;
      lineItems.push({
        productId: product.id,
        qty: item.qty,
        unitPrice: product.price,
      });
    }

    const [order] = await OrderModel.create({
      data: { customerEmail, status: "paid", total },
    });

    for (const line of lineItems) {
      await OrderItemModel.create({
        data: {
          order: order.id,
          product: line.productId,
          qty: line.qty,
          unitPrice: line.unitPrice,
        },
      });
    }

    return order;
  });
}

async function main() {
  await setupSchema();

  const [keyboard] = await ProductModel.create({
    data: { sku: "KB-01", name: "Mechanical Keyboard", price: 120, stock: 5 },
  });
  const [mouse] = await ProductModel.create({
    data: { sku: "MS-01", name: "Wireless Mouse", price: 60, stock: 2 },
  });

  // 1. Successful atomic checkout
  const order = await checkout("buyer@example.com", [
    { productId: keyboard.id, qty: 2 },
    { productId: mouse.id, qty: 1 },
  ]);
  console.log("Order completed:", order);

  // 2. Rollback demonstration when second item exceeds remaining stock (mouse only has 1 left)
  try {
    await checkout("fail@example.com", [
      { productId: keyboard.id, qty: 1 },
      { productId: mouse.id, qty: 5 },
    ]);
  } catch (err) {
    console.log("Rolled back failed checkout:", (err as Error).message);
  }

  // Verify keyboard stock stayed at 3 (not 2) after rollback
  const keyboardAfter = await ProductModel.findById(keyboard.id);
  console.log("Keyboard stock after rollback (expected 3):", keyboardAfter?.stock);

  // 3. Revenue aggregation
  const stats = await OrderModel.aggregate({
    where: { status: "paid" },
    select: {
      total: { sum: true, avg: true, count: true },
    },
  });
  console.log("Order revenue summary:", stats);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => db.close());
