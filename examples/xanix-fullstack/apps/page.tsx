import React, { useEffect, useState } from "react";
import { PostModel, UserModel } from "../xansql/main/index";

type PostRow = {
  id: number;
  title: string;
  author?: { id: number; name: string } | null;
};

const Page = () => {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [title, setTitle] = useState("");
  const [cover, setCover] = useState<File | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    PostModel.find({
      where: { published: true },
      select: { id: true, title: true, author: { id: true, name: true } },
      order: { id: "desc" },
      realtime: {
        bucket: "xanix-posts",
        signal: controller.signal,
        onUpdate: (nextPosts) => {
          if (!controller.signal.aborted) setPosts(nextPosts as PostRow[]);
        },
      },
    }).then((initial) => {
      if (!controller.signal.aborted) setPosts(initial as PostRow[]);
    });

    return () => controller.abort();
  }, []);

  async function createPost(e: React.FormEvent) {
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
    <main>
      <h1>Xanix + Xansql Full-Stack</h1>
      <form onSubmit={createPost} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Write a post title..."
        />
        <input type="file" onChange={(e) => setCover(e.target.files?.[0] ?? null)} />
        <button type="submit">Publish</button>
        <a href="/api/posts/export">Export CSV</a>
      </form>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong> {post.author ? `— ${post.author.name}` : ""}
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Page;
