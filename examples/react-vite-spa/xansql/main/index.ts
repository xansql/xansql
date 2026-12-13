import Xansql from "xansql";
import config from "./config";
import PhotoPostSchema from "./schemas/PhotoPostSchema";

const db = new Xansql(config);

export const PhotoPostModel = db.model(PhotoPostSchema);

export default db;
