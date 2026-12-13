import Xansql from "xansql";
import config from "./config";
import TicketSchema from "./schemas/TicketSchema";

const db = new Xansql(config);

export const TicketModel = db.model(TicketSchema);

export default db;
