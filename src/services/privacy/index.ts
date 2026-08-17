import { db } from "@/lib/db";

export const DPDP_NOTICE_TEXT =
  "Designed with DPDP Act 2023 principles in mind. SwasthAI collects and processes your personal account information strictly for identity management, authentication, and platform security.";

export async function recordConsent(
  userId: string,
  purpose: string = "ACCOUNT_MANAGEMENT",
  noticeText: string = DPDP_NOTICE_TEXT
) {
  return db.consentRecord.create({
    data: {
      userId,
      purpose,
      consentNotice: noticeText,
      granted: true,
      grantedAt: new Date(),
    },
  });
}

export async function recordAuditLog(
  userId: string | null,
  action: string,
  details?: string,
  ipAddress?: string
) {
  return db.auditLog.create({
    data: {
      userId,
      action,
      details: details || null,
      ipAddress: ipAddress || null,
    },
  });
}

export async function getUserConsents(userId: string) {
  return db.consentRecord.findMany({
    where: { userId },
    orderBy: { grantedAt: "desc" },
  });
}
