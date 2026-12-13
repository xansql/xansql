import type { APIRoute } from "astro";
import db from "../../../xansql/main/index";

export const prerender = false;

export const ALL: APIRoute = ({ request }) => db.serve(request);
