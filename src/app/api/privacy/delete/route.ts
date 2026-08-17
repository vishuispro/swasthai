import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Permanent cascade deletion of User account & associated sessions/consents/audit logs
    await db.user.delete({ where: { id: session.userId } });

    const response = NextResponse.json({
      success: true,
      message: "Account and personal data erased. Designed with DPDP Act 2023 principles in mind.",
    });

    response.cookies.set("swasth_session", "", {
      httpOnly: true,
      expires: new Date(0),
      path: "/",
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: "Erasure failed" }, { status: 500 });
  }
}
