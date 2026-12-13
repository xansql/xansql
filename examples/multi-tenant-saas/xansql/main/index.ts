import Xansql from "xansql";
import config from "./config";
import InvoiceSchema from "./schemas/InvoiceSchema";

const db = new Xansql(config);

export const InvoiceModel = db.model(InvoiceSchema);

export default db;
