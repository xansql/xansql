import Xansql from "xansql";
import config from "./config";
import ArticleSchema from "./schemas/ArticleSchema";

const db = new Xansql(config);

export const ArticleModel = db.model(ArticleSchema);

export default db;
