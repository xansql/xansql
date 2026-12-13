import db, { PostModel, UserModel } from "./xansql/main/index";

async function main() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS "users" (
      "id" INTEGER PRIMARY KEY AUTOINCREMENT,
      "name" TEXT NOT NULL,
      "email" TEXT NOT NULL UNIQUE,
      "password" TEXT NOT NULL,
      "role" TEXT NOT NULL DEFAULT 'member',
      "createdAt" TEXT NOT NULL
    )
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS "posts" (
      "id" INTEGER PRIMARY KEY AUTOINCREMENT,
      "title" TEXT NOT NULL,
      "views" INTEGER NOT NULL DEFAULT 0,
      "published" INTEGER NOT NULL DEFAULT 1,
      "author" INTEGER NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
      "createdAt" TEXT NOT NULL
    )
  `);

  const alice = await db.transaction(async () => {
    const [created] = await UserModel.create({
      data: {
        name: "Alice Johnson",
        email: "ALICE@EXAMPLE.COM",
        password: "SuperSecret!123",
        role: "admin",
      },
    });
    await PostModel.create({
      data: {
        title: "Getting Started with Xansql",
        views: 120,
        author: created.id,
      },
    });
    return created;
  });

  console.log("Created user (password omitted):", alice);

  const page = await UserModel.paginate({
    page: 1,
    perpage: 10,
    select: {
      id: true,
      name: true,
      email: true,
      posts: { id: true, title: true, views: true },
    },
    cache: { ttl: 15_000, tags: ["users-feed"] },
  });
  console.log("Paginated users:", JSON.stringify(page, null, 2));

  const csvRes = await PostModel.export({
    format: "csv",
    trigger: false,
    headers: { title: "Post Title", "author.name": "Author" },
    select: { id: true, title: true, views: true, author: { name: true } },
  });
  const payload = await csvRes.json();
  console.log("CSV Export:\n" + payload.data);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => db.close());
