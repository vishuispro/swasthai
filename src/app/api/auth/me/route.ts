import { NextResponse } from "next/server";
import { getSessionUser, parseCookies } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const cookies = parseCookies(req.headers.get("cookie"));
    const token = cookies["swasth_session"];

    if (!token) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const sessionUser = await getSessionUser(req);
    if (!sessionUser) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    // Verify session still active in DB
    const activeSession = await db.session.findFirst({
      where: {
        token,
        userId: sessionUser.userId,
        expiresAt: { gt: new Date() },
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
          },
        },
      },
    });

    if (!activeSession || !activeSession.user) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    return NextResponse.json({
      authenticated: true,
      user: activeSession.user,
    });
  } catch (error) {
    return NextResponse.json({ authenticated: false, error: "Authentication check failed" }, { status: 500 });
  }
}
