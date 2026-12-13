import { PostModel } from "../../../../xansql/main/index";

export const runtime = "nodejs";

export function GET() {
  return PostModel.export({
    format: "csv",
    where: { published: true },
    headers: { title: "Title", "author.name": "Author" },
    select: { id: true, title: true, author: { name: true } },
    order: { id: "desc" },
  });
}
