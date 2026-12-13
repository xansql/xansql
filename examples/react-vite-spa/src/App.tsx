import { useEffect, useState } from "react";
import { PhotoPostModel } from "../xansql/main/index";

type PostItem = { id: number; caption: string; image?: string | null };

export default function App() {
  const [items, setItems] = useState<PostItem[]>([]);
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    PhotoPostModel.find({
      order: { id: "desc" },
      realtime: {
        bucket: "photo-wall",
        signal: controller.signal,
        onUpdate: (rows) => {
          if (!controller.signal.aborted) setItems(rows as PostItem[]);
        },
      },
    }).then((initial) => {
      if (!controller.signal.aborted) setItems(initial as PostItem[]);
    });
    return () => controller.abort();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await PhotoPostModel.create({
      data: { caption, image: file ?? undefined },
    });
    setCaption("");
    setFile(null);
  }

  return (
    <main>
      <h1>React + Vite + Xansql</h1>
      <form onSubmit={submit}>
        <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption" />
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        <button type="submit">Upload & Create</button>
      </form>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.caption} {item.image ? `(${item.image})` : ""}
          </li>
        ))}
      </ul>
    </main>
  );
}
