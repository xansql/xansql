import { Model, XQL } from "xansql";

class PhotoPostSchema extends Model {
  table = "photo_posts";
  schema = {
    id: XQL.id(),
    caption: XQL.string().min(2),
    image: XQL.file().maxSize(5 * 1024 * 1024).nullable(),
    createdAt: XQL.createdAt(),
  };
}

export default PhotoPostSchema;
