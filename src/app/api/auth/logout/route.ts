import { NextResponse } from "next/server";
import { getSessionUser, parseCookies } from "@/lib/auth";
import { db } from "@/lib/db";
import { recordAuditLog } from "@/services/privacy";

export async function POST(req: Request) {
  try {
    const session = await getSessionUser(req);
    const cookies = parseCookies(req.headers.get("cookie"));
    const token = cookies["swasth_session"];

    if (token) {
      await db.session.deleteMany({ where: { token } });
    }

    if (session) {
      await recordAuditLog(session.userId, "USER_LOGOUT", "User logged out");
    }

    const response = NextResponse.json({ success: true, message: "Logged out successfully" });
    response.cookies.set("swasth_session", "", {
      httpOnly: true,
      expires: new Date(0),
      path: "/",
    });
    return response;
  } catch (error) {
    const response = NextResponse.json({ success: true, message: "Logged out" });
    response.cookies.set("swasth_session", "", {
      httpOnly: true,
      expires: new Date(0),
      path: "/",
    });
    return response;
  }
}
