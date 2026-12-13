import type { RequestHandler } from "@sveltejs/kit";
import db from "../../../../xansql/main/index";

const handle: RequestHandler = ({ request }) => db.serve(request);

export const GET = handle;
export const POST = handle;
