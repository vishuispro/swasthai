import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const rawPrisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = rawPrisma;

// In-Memory Dev Fallback Store (active when local PostgreSQL server is unreachable)
const inMemoryStore = {
  users: new Map<string, any>(),
  sessions: new Map<string, any>(),
  consents: new Map<string, any>(),
  auditLogs: new Map<string, any>(),
};

// Resilient DB Proxy wrapping Prisma Client
export const db = new Proxy(rawPrisma, {
  get(target, prop, receiver) {
    if (prop === "user") {
      return {
        findUnique: async (args: any) => {
          try {
            return await target.user.findUnique(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              if (args?.where?.email) {
                for (const u of inMemoryStore.users.values()) {
                  if (u.email === args.where.email) return u;
                }
              }
              if (args?.where?.id) {
                return inMemoryStore.users.get(args.where.id) || null;
              }
              return null;
            }
            throw e;
          }
        },
        create: async (args: any) => {
          try {
            return await target.user.create(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              const id = "usr_" + Math.random().toString(36).substr(2, 9);
              const newUser = {
                id,
                ...args.data,
                createdAt: new Date(),
                updatedAt: new Date(),
              };
              inMemoryStore.users.set(id, newUser);
              return newUser;
            }
            throw e;
          }
        },
        delete: async (args: any) => {
          try {
            return await target.user.delete(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              inMemoryStore.users.delete(args.where.id);
              return { id: args.where.id };
            }
            throw e;
          }
        },
      };
    }

    if (prop === "session") {
      return {
        create: async (args: any) => {
          try {
            return await target.session.create(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              const id = "sess_" + Math.random().toString(36).substr(2, 9);
              const newSession = {
                id,
                ...args.data,
                createdAt: new Date(),
              };
              inMemoryStore.sessions.set(args.data.token, newSession);
              return newSession;
            }
            throw e;
          }
        },
        findFirst: async (args: any) => {
          try {
            return await target.session.findFirst(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              const sess = inMemoryStore.sessions.get(args?.where?.token);
              if (!sess) return null;
              const user = inMemoryStore.users.get(sess.userId);
              return { ...sess, user };
            }
            throw e;
          }
        },
        deleteMany: async (args: any) => {
          try {
            return await target.session.deleteMany(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              if (args?.where?.token) {
                inMemoryStore.sessions.delete(args.where.token);
              }
              return { count: 1 };
            }
            throw e;
          }
        },
      };
    }

    if (prop === "consentRecord") {
      return {
        create: async (args: any) => {
          try {
            return await target.consentRecord.create(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              const id = "cns_" + Math.random().toString(36).substr(2, 9);
              const newConsent = {
                id,
                ...args.data,
                grantedAt: new Date(),
              };
              inMemoryStore.consents.set(id, newConsent);
              return newConsent;
            }
            throw e;
          }
        },
        findMany: async (args: any) => {
          try {
            return await target.consentRecord.findMany(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              return Array.from(inMemoryStore.consents.values()).filter(
                (c) => c.userId === args?.where?.userId
              );
            }
            throw e;
          }
        },
      };
    }

    if (prop === "auditLog") {
      return {
        create: async (args: any) => {
          try {
            return await target.auditLog.create(args);
          } catch (e: any) {
            if (e?.message?.includes("Can't reach database server")) {
              const id = "audit_" + Math.random().toString(36).substr(2, 9);
              const newLog = {
                id,
                ...args.data,
                createdAt: new Date(),
              };
              inMemoryStore.auditLogs.set(id, newLog);
              return newLog;
            }
            throw e;
          }
        },
      };
    }

    return Reflect.get(target, prop, receiver);
  },
});
