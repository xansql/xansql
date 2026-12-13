import db, { InvoiceModel } from "./xansql/main/index";

async function runTenantDemo(tenantId: string, customer: string, amount: number) {
  await db.withShard(tenantId, async () => {
    await db.query(`
      CREATE TABLE IF NOT EXISTS "invoices" (
        "id" INTEGER PRIMARY KEY AUTOINCREMENT,
        "customer" TEXT NOT NULL,
        "amount" REAL NOT NULL,
        "paid" INTEGER NOT NULL DEFAULT 0,
        "createdAt" TEXT NOT NULL
      )
    `);
    await InvoiceModel.create({ data: { customer, amount, paid: true } });
    const rows = await InvoiceModel.find({ cache: true, order: { id: "desc" } });
    console.log(`[${tenantId}] invoices:`, rows);
  });
}

await runTenantDemo("acme", "Acme Corp", 499);
await runTenantDemo("globex", "Globex Inc", 1299);
await db.close();
