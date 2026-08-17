import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userData = await db.user.findUnique({
      where: { id: session.userId },
      include: {
        consentRecords: true,
        auditLogs: true,
      },
    });

    return NextResponse.json({
      exportNotice: "SwasthAI Data Portability JSON — Designed with DPDP Act 2023 principles in mind.",
      exportedAt: new Date().toISOString(),
      user: userData,
    });
  } catch (error) {
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
