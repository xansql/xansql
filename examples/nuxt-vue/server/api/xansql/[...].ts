import { defineEventHandler, toWebRequest } from "h3";
import db from "../../../xansql/main/index";

export default defineEventHandler((event) => {
  return db.serve(toWebRequest(event));
});
