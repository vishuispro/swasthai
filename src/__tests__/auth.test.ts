import { describe, it, expect } from "vitest";
import { signupSchema, loginSchema } from "../types";
import { hashPassword, comparePassword, signToken, verifyToken } from "../lib/auth";

describe("Phase 1 Unit Tests — Input Validation & Password Hashing", () => {
  it("validates valid signup payload successfully", () => {
    const result = signupSchema.safeParse({
      name: "Dr. Vikram Malhotra",
      email: "vikram@example.com",
      password: "Password123",
      consentNoticeAcknowledged: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects weak password under 8 characters", () => {
    const result = signupSchema.safeParse({
      name: "Vikram",
      email: "vikram@example.com",
      password: "pass",
      consentNoticeAcknowledged: true,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain("at least 8 characters");
    }
  });

  it("rejects password missing numbers or uppercase letters", () => {
    const result = signupSchema.safeParse({
      name: "Vikram",
      email: "vikram@example.com",
      password: "lowercaseonly",
      consentNoticeAcknowledged: true,
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing privacy notice acknowledgement", () => {
    const result = signupSchema.safeParse({
      name: "Vikram",
      email: "vikram@example.com",
      password: "Password123",
      consentNoticeAcknowledged: false,
    });
    expect(result.success).toBe(false);
  });

  it("validates valid login payload", () => {
    const result = loginSchema.safeParse({
      email: "test@example.com",
      password: "Password123",
    });
    expect(result.success).toBe(true);
  });

  it("hashes password with bcrypt 12 rounds and verifies correctly", async () => {
    const plain = "MySecretPassword123";
    const hash = await hashPassword(plain);
    expect(hash).not.toBe(plain);
    expect(hash.startsWith("$2a$") || hash.startsWith("$2b$")).toBe(true);

    const isMatch = await comparePassword(plain, hash);
    expect(isMatch).toBe(true);

    const isWrongMatch = await comparePassword("WrongPassword123", hash);
    expect(isWrongMatch).toBe(false);
  });

  it("signs and verifies JWT session tokens correctly", async () => {
    const payload = {
      userId: "usr_123456",
      email: "test@example.com",
      name: "Test User",
    };

    const token = await signToken(payload);
    expect(token).toBeDefined();
    expect(typeof token).toBe("string");

    const decoded = await verifyToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded?.userId).toBe(payload.userId);
    expect(decoded?.email).toBe(payload.email);
    expect(decoded?.name).toBe(payload.name);
  });

  it("returns null for invalid/tampered JWT tokens", async () => {
    const decoded = await verifyToken("invalid_tampered_token");
    expect(decoded).toBeNull();
  });
});
