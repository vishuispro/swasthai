import { POST as SignupPOST } from "../signup/route";

export async function POST(req: Request) {
  return SignupPOST(req);
}
