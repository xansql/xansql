"use client";

import { useEffect, useState } from "react";
import { PostModel, UserModel } from "../../xansql/main/index";

type FeedPost = {
  id: number;
  title: string;
  author?: { id: number; name: string } | null;
};

export function LiveFeed({ initialPosts = [] }: { initialPosts?: FeedPost[] }) {
  const [posts, setPosts] = useState<FeedPost[]>(initialPosts);
  const [title, setTitle] = useState("");
  const [cover, setCover] = useState<File | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    PostModel.find({
      where: { published: true },
      select: { id: true, title: true, author: { id: true, name: true } },
      order: { id: "desc" },
      realtime: {
        bucket: "public-feed",
        signal: controller.signal,
        onUpdate: (rows) => {
          if (!controller.signal.aborted) setPosts(rows as FeedPost[]);
        },
      },
    }).then((rows) => {
      if (!controller.signal.aborted) setPosts(rows as FeedPost[]);
    });

    return () => controller.abort();
  }, []);

  async function addPost(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    let [author] = await UserModel.find({ limit: { take: 1 } });
    if (!author) {
      [author] = await UserModel.create({
        data: { name: "Demo Author", email: "demo@xansql.dev" },
      });
    }
    await PostModel.create({
      data: {
        title,
        published: true,
        cover: cover ?? undefined,
        author: author.id,
      },
    });
    setTitle("");
    setCover(null);
  }

  return (
    <section>
      <form onSubmit={addPost} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Write a live post..."
        />
        <input type="file" onChange={(e) => setCover(e.target.files?.[0] ?? null)} />
        <button type="submit">Publish</button>
        <a href="/api/posts/export">Export CSV</a>
      </form>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            {p.title} {p.author ? `by ${p.author.name}` : ""}
          </li>
        ))}
      </ul>
    </section>
  );
}
