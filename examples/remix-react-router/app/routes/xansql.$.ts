import db from "../../xansql/main/index";

export const loader = ({ request }: { request: Request }) => db.serve(request);
export const action = ({ request }: { request: Request }) => db.serve(request);
