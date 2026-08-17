import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, signToken, checkAuthRateLimit } from "@/lib/auth";
import { signupSchema } from "@/types";
import { recordConsent, recordAuditLog, DPDP_NOTICE_TEXT } from "@/services/privacy";

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    if (!checkAuthRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many attempts. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = signupSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Validation failed";
      return NextResponse.json(
        { error: firstError, details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { name, email, password } = parsed.data;

    // Check duplicate email
    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email address already exists" },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const user = await db.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
    });

    // Record DPDP Notice Consent & Audit Log
    await recordConsent(user.id, "ACCOUNT_MANAGEMENT", DPDP_NOTICE_TEXT);
    await recordAuditLog(user.id, "USER_SIGNUP", `User registered with email ${email}`, ip);

    // Create session token & set HttpOnly cookie
    const sessionPayload = { userId: user.id, email: user.email, name: user.name };
    const token = await signToken(sessionPayload);

    // Create Session DB record
    await db.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    });

    const response = NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email },
    });

    response.cookies.set("swasth_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Signup API Error:", error);
    return NextResponse.json(
      { error: "An unexpected server error occurred" },
      { status: 500 }
    );
  }
}
