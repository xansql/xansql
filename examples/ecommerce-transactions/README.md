# E-Commerce Checkout & Transactions Example

Demonstrates atomic multi-table checkouts inside `db.transaction()` with inventory decrements, automatic rollback on stock failure, relational `Order` -> `OrderItem` -> `Product` schemas, and revenue `aggregate()`.

## Run

```bash
npm install
npm start
```
