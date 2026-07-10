import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock context for testing
function createMockContext(role: string = "admin"): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: role as any,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
      active: 1,
    },
    req: {
      protocol: "https",
      headers: {},
    } as any,
    res: {
      clearCookie: () => {},
    } as any,
  };
}

describe("Inventory System", () => {
  describe("Dashboard", () => {
    it("should return dashboard stats", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const stats = await caller.dashboard.getStats();

      expect(stats).toBeDefined();
      expect(stats?.negocioSistema).toBeGreaterThanOrEqual(0);
      expect(stats?.aplicacionesSistema).toBeGreaterThanOrEqual(0);
      expect(stats?.infraestructuraServidor).toBeGreaterThanOrEqual(0);
      expect(stats?.informacionBd).toBeGreaterThanOrEqual(0);
      expect(stats?.infraRedBalanceo).toBeGreaterThanOrEqual(0);
      expect(stats?.seguridadBd).toBeGreaterThanOrEqual(0);
      expect(Array.isArray(stats?.recentAudits)).toBe(true);
    });
  });

  describe("Negocio Sistema", () => {
    it("should list negocio sistema records", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const records = await caller.negocioSistema.list();

      expect(Array.isArray(records)).toBe(true);
    });

    it("should deny create to non-admin/dba users", async () => {
      const ctx = createMockContext("operador");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.negocioSistema.create({
          nombre: "Test",
          descripcion: "Test description",
        });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should allow create to admin users", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const testName = `Test_${Date.now()}`;
      const record = await caller.negocioSistema.create({
        nombre: testName,
        descripcion: "Test description",
        responsable: "Test User",
      });

      expect(record).toBeDefined();
      expect(record?.nombre).toBe(testName);
    });
  });

  describe("Access Control", () => {
    it("should deny audit access to non-admin/dba users", async () => {
      const ctx = createMockContext("operador");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.auditoria.list({ limit: 10, offset: 0 });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should allow audit access to admin users", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const audits = await caller.auditoria.list({ limit: 10, offset: 0 });

      expect(Array.isArray(audits)).toBe(true);
    });

    it("should deny user management to non-admin users", async () => {
      const ctx = createMockContext("dba");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.usuarios.list();
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("Authentication", () => {
    it("should return current user info", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const user = await caller.auth.me();

      expect(user).toBeDefined();
      expect(user?.id).toBe(1);
      expect(user?.role).toBe("admin");
    });

    it("should handle logout", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.logout();

      expect(result.success).toBe(true);
    });
  });
});
