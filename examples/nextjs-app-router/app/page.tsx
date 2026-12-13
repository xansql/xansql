import { PostModel } from "../xansql/main/index";
import { LiveFeed } from "./posts/LiveFeed";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Server Component read directly on PostgreSQL
  const initialPosts = await PostModel.find({
    where: { published: true },
    select: { id: true, title: true, author: { id: true, name: true } },
    order: { id: "desc" },
    cache: { ttl: 30_000 },
  });

  return (
    <main>
      <h1>Next.js App Router + Xansql</h1>
      <LiveFeed initialPosts={initialPosts as any[]} />
    </main>
  );
}
