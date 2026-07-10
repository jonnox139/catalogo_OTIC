import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import * as db from "./db";
import { z } from "zod";

// Procedimiento protegido que valida roles específicos
const createRoleProtectedProcedure = (allowedRoles: string[]) => {
  return protectedProcedure.use(({ ctx, next }) => {
    if (!allowedRoles.includes(ctx.user.role)) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: `Este rol no tiene permisos para realizar esta acción. Roles permitidos: ${allowedRoles.join(", ")}`,
      });
    }
    return next({ ctx });
  });
};

// Esquemas de validación
const negocioSistemaSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  descripcion: z.string().optional(),
  responsable: z.string().optional(),
});

const aplicacionesSistemaSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  version: z.string().optional(),
  descripcion: z.string().optional(),
  responsable: z.string().optional(),
});

const infraestructuraServidorSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  ip: z.string().optional(),
  sistemaOperativo: z.string().optional(),
  descripcion: z.string().optional(),
  responsable: z.string().optional(),
});

const informacionBdSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  tipo: z.string().optional(),
  servidor: z.string().optional(),
  descripcion: z.string().optional(),
  responsable: z.string().optional(),
});

const infraRedBalanceoSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  tipo: z.string().optional(),
  ip: z.string().optional(),
  descripcion: z.string().optional(),
  responsable: z.string().optional(),
});

const seguridadBdSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  tipo: z.string().optional(),
  descripcion: z.string().optional(),
  responsable: z.string().optional(),
});

const userSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  role: z.enum(["user", "admin", "dba", "analista", "operador"]).optional(),
});

// Helper para registrar auditoría
async function logAuditAction(
  userId: number,
  action: "CREATE" | "UPDATE" | "DELETE",
  tableName: string,
  recordId: number,
  oldValue?: unknown,
  newValue?: unknown
) {
  await db.logAudit({
    userId,
    action,
    tableName,
    recordId,
    oldValue: oldValue ? JSON.stringify(oldValue) : null,
    newValue: newValue ? JSON.stringify(newValue) : null,
    timestamp: new Date(),
  });
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Dashboard
  dashboard: router({
    getStats: protectedProcedure.query(async () => {
      return await db.getDashboardStats();
    }),
  }),

  // Negocio Sistema
  negocioSistema: router({
    list: protectedProcedure.query(async () => {
      return await db.getNegocioSistemaList();
    }),
    getById: protectedProcedure.input(z.number()).query(async ({ input }) => {
      return await db.getNegocioSistemaById(input);
    }),
    create: createRoleProtectedProcedure(["admin", "dba"])
      .input(negocioSistemaSchema)
      .mutation(async ({ input, ctx }) => {
        const record = await db.createNegocioSistema(input);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "CREATE",
            "negocio_sistema",
            record.id,
            null,
            record
          );
        }
        return record;
      }),
    update: createRoleProtectedProcedure(["admin", "dba"])
      .input(z.object({ id: z.number(), data: negocioSistemaSchema.partial() }))
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getNegocioSistemaById(input.id);
        const record = await db.updateNegocioSistema(input.id, input.data);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "negocio_sistema",
            input.id,
            oldRecord,
            record
          );
        }
        return record;
      }),
    delete: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getNegocioSistemaById(input);
        await db.deleteNegocioSistema(input);
        if (oldRecord) {
          await logAuditAction(
            ctx.user.id,
            "DELETE",
            "negocio_sistema",
            input,
            oldRecord,
            null
          );
        }
        return { success: true };
      }),
  }),

  // Aplicaciones Sistema
  aplicacionesSistema: router({
    list: protectedProcedure.query(async () => {
      return await db.getAplicacionesSistemaList();
    }),
    getById: protectedProcedure.input(z.number()).query(async ({ input }) => {
      return await db.getAplicacionesSistemaById(input);
    }),
    create: createRoleProtectedProcedure(["admin", "dba"])
      .input(aplicacionesSistemaSchema)
      .mutation(async ({ input, ctx }) => {
        const record = await db.createAplicacionesSistema(input);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "CREATE",
            "aplicaciones_sistema",
            record.id,
            null,
            record
          );
        }
        return record;
      }),
    update: createRoleProtectedProcedure(["admin", "dba"])
      .input(
        z.object({
          id: z.number(),
          data: aplicacionesSistemaSchema.partial(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getAplicacionesSistemaById(input.id);
        const record = await db.updateAplicacionesSistema(input.id, input.data);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "aplicaciones_sistema",
            input.id,
            oldRecord,
            record
          );
        }
        return record;
      }),
    delete: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getAplicacionesSistemaById(input);
        await db.deleteAplicacionesSistema(input);
        if (oldRecord) {
          await logAuditAction(
            ctx.user.id,
            "DELETE",
            "aplicaciones_sistema",
            input,
            oldRecord,
            null
          );
        }
        return { success: true };
      }),
  }),

  // Infraestructura Servidor
  infraestructuraServidor: router({
    list: protectedProcedure.query(async () => {
      return await db.getInfraestructuraServidorList();
    }),
    getById: protectedProcedure.input(z.number()).query(async ({ input }) => {
      return await db.getInfraestructuraServidorById(input);
    }),
    create: createRoleProtectedProcedure(["admin", "dba"])
      .input(infraestructuraServidorSchema)
      .mutation(async ({ input, ctx }) => {
        const record = await db.createInfraestructuraServidor(input);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "CREATE",
            "infraestructura_servidor",
            record.id,
            null,
            record
          );
        }
        return record;
      }),
    update: createRoleProtectedProcedure(["admin", "dba"])
      .input(
        z.object({
          id: z.number(),
          data: infraestructuraServidorSchema.partial(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getInfraestructuraServidorById(input.id);
        const record = await db.updateInfraestructuraServidor(
          input.id,
          input.data
        );
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "infraestructura_servidor",
            input.id,
            oldRecord,
            record
          );
        }
        return record;
      }),
    delete: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getInfraestructuraServidorById(input);
        await db.deleteInfraestructuraServidor(input);
        if (oldRecord) {
          await logAuditAction(
            ctx.user.id,
            "DELETE",
            "infraestructura_servidor",
            input,
            oldRecord,
            null
          );
        }
        return { success: true };
      }),
  }),

  // Información BD
  informacionBd: router({
    list: protectedProcedure.query(async () => {
      return await db.getInformacionBdList();
    }),
    getById: protectedProcedure.input(z.number()).query(async ({ input }) => {
      return await db.getInformacionBdById(input);
    }),
    create: createRoleProtectedProcedure(["admin", "dba"])
      .input(informacionBdSchema)
      .mutation(async ({ input, ctx }) => {
        const record = await db.createInformacionBd(input);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "CREATE",
            "informacion_bd",
            record.id,
            null,
            record
          );
        }
        return record;
      }),
    update: createRoleProtectedProcedure(["admin", "dba"])
      .input(z.object({ id: z.number(), data: informacionBdSchema.partial() }))
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getInformacionBdById(input.id);
        const record = await db.updateInformacionBd(input.id, input.data);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "informacion_bd",
            input.id,
            oldRecord,
            record
          );
        }
        return record;
      }),
    delete: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getInformacionBdById(input);
        await db.deleteInformacionBd(input);
        if (oldRecord) {
          await logAuditAction(
            ctx.user.id,
            "DELETE",
            "informacion_bd",
            input,
            oldRecord,
            null
          );
        }
        return { success: true };
      }),
  }),

  // Infra Red Balanceo
  infraRedBalanceo: router({
    list: protectedProcedure.query(async () => {
      return await db.getInfraRedBalanceoList();
    }),
    getById: protectedProcedure.input(z.number()).query(async ({ input }) => {
      return await db.getInfraRedBalanceoById(input);
    }),
    create: createRoleProtectedProcedure(["admin", "dba"])
      .input(infraRedBalanceoSchema)
      .mutation(async ({ input, ctx }) => {
        const record = await db.createInfraRedBalanceo(input);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "CREATE",
            "infra_red_balanceo",
            record.id,
            null,
            record
          );
        }
        return record;
      }),
    update: createRoleProtectedProcedure(["admin", "dba"])
      .input(
        z.object({
          id: z.number(),
          data: infraRedBalanceoSchema.partial(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getInfraRedBalanceoById(input.id);
        const record = await db.updateInfraRedBalanceo(input.id, input.data);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "infra_red_balanceo",
            input.id,
            oldRecord,
            record
          );
        }
        return record;
      }),
    delete: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getInfraRedBalanceoById(input);
        await db.deleteInfraRedBalanceo(input);
        if (oldRecord) {
          await logAuditAction(
            ctx.user.id,
            "DELETE",
            "infra_red_balanceo",
            input,
            oldRecord,
            null
          );
        }
        return { success: true };
      }),
  }),

  // Seguridad BD
  seguridadBd: router({
    list: protectedProcedure.query(async () => {
      return await db.getSeguridadBdList();
    }),
    getById: protectedProcedure.input(z.number()).query(async ({ input }) => {
      return await db.getSeguridadBdById(input);
    }),
    create: createRoleProtectedProcedure(["admin", "dba"])
      .input(seguridadBdSchema)
      .mutation(async ({ input, ctx }) => {
        const record = await db.createSeguridadBd(input);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "CREATE",
            "seguridad_bd",
            record.id,
            null,
            record
          );
        }
        return record;
      }),
    update: createRoleProtectedProcedure(["admin", "dba"])
      .input(z.object({ id: z.number(), data: seguridadBdSchema.partial() }))
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getSeguridadBdById(input.id);
        const record = await db.updateSeguridadBd(input.id, input.data);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "seguridad_bd",
            input.id,
            oldRecord,
            record
          );
        }
        return record;
      }),
    delete: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getSeguridadBdById(input);
        await db.deleteSeguridadBd(input);
        if (oldRecord) {
          await logAuditAction(
            ctx.user.id,
            "DELETE",
            "seguridad_bd",
            input,
            oldRecord,
            null
          );
        }
        return { success: true };
      }),
  }),

  // Usuarios
  usuarios: router({
    list: createRoleProtectedProcedure(["admin"]).query(async () => {
      return await db.getAllUsers();
    }),
    getById: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .query(async ({ input }) => {
        return await db.getUserById(input);
      }),
    update: createRoleProtectedProcedure(["admin"])
      .input(z.object({ id: z.number(), data: userSchema }))
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getUserById(input.id);
        const record = await db.updateUser(input.id, input.data);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "users",
            input.id,
            oldRecord,
            record
          );
        }
        return record;
      }),
    deactivate: createRoleProtectedProcedure(["admin"])
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        const oldRecord = await db.getUserById(input);
        const record = await db.deactivateUser(input);
        if (record) {
          await logAuditAction(
            ctx.user.id,
            "UPDATE",
            "users",
            input,
            oldRecord,
            record
          );
        }
        return record;
      }),
  }),

  // Auditoría
  auditoria: router({
    list: createRoleProtectedProcedure(["admin", "dba"])
      .input(
        z.object({
          limit: z.number().default(100),
          offset: z.number().default(0),
        })
      )
      .query(async ({ input }) => {
        return await db.getAuditLogs(input.limit, input.offset);
      }),
  }),
});

export type AppRouter = typeof appRouter;
