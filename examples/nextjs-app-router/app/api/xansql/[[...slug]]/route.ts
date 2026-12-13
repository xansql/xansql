import db from "../../../../xansql/main/index";

export const runtime = "nodejs";

export const GET = (req: Request) => db.serve(req);
export const POST = (req: Request) => db.serve(req);
