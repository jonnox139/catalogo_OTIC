import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  negocioSistema,
  InsertNegocioSistema,
  NegocioSistema,
  aplicacionesSistema,
  InsertAplicacionesSistema,
  AplicacionesSistema,
  infraestructuraServidor,
  InsertInfraestructuraServidor,
  InfraestructuraServidor,
  informacionBd,
  InsertInformacionBd,
  InformacionBd,
  infraRedBalanceo,
  InsertInfraRedBalanceo,
  InfraRedBalanceo,
  seguridadBd,
  InsertSeguridadBd,
  SeguridadBd,
  auditoriaLog,
  InsertAuditoriaLog,
  AuditoriaLog,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "username"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getAllUsers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(users);
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUser(id: number, data: Partial<InsertUser>) {
  const db = await getDb();
  if (!db) return undefined;
  await db.update(users).set(data).where(eq(users.id, id));
  return getUserById(id);
}

export async function deactivateUser(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  await db.update(users).set({ active: 0 }).where(eq(users.id, id));
  return getUserById(id);
}

// Auditoría
export async function logAudit(audit: InsertAuditoriaLog) {
  const db = await getDb();
  if (!db) return;
  await db.insert(auditoriaLog).values(audit);
}

export async function getAuditLogs(limit: number = 100, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(auditoriaLog)
    .orderBy((t) => desc(t.timestamp))
    .limit(limit)
    .offset(offset);
}

// Negocio Sistema
export async function getNegocioSistemaList() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(negocioSistema);
}

export async function getNegocioSistemaById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(negocioSistema)
    .where(eq(negocioSistema.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createNegocioSistema(data: InsertNegocioSistema) {
  const db = await getDb();
  if (!db) return undefined;
  await db.insert(negocioSistema).values(data);
  // Get the last inserted record by name (unique constraint)
  const result = await db
    .select()
    .from(negocioSistema)
    .where(eq(negocioSistema.nombre, data.nombre))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateNegocioSistema(
  id: number,
  data: Partial<InsertNegocioSistema>
) {
  const db = await getDb();
  if (!db) return undefined;
  await db.update(negocioSistema).set(data).where(eq(negocioSistema.id, id));
  return getNegocioSistemaById(id);
}

export async function deleteNegocioSistema(id: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(negocioSistema).where(eq(negocioSistema.id, id));
}

// Aplicaciones Sistema
export async function getAplicacionesSistemaList() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(aplicacionesSistema);
}

export async function getAplicacionesSistemaById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(aplicacionesSistema)
    .where(eq(aplicacionesSistema.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createAplicacionesSistema(data: InsertAplicacionesSistema) {
  const db = await getDb();
  if (!db) return undefined;
  await db.insert(aplicacionesSistema).values(data);
  const result = await db
    .select()
    .from(aplicacionesSistema)
    .where(eq(aplicacionesSistema.nombre, data.nombre))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateAplicacionesSistema(
  id: number,
  data: Partial<InsertAplicacionesSistema>
) {
  const db = await getDb();
  if (!db) return undefined;
  await db
    .update(aplicacionesSistema)
    .set(data)
    .where(eq(aplicacionesSistema.id, id));
  return getAplicacionesSistemaById(id);
}

export async function deleteAplicacionesSistema(id: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(aplicacionesSistema).where(eq(aplicacionesSistema.id, id));
}

// Infraestructura Servidor
export async function getInfraestructuraServidorList() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(infraestructuraServidor);
}

export async function getInfraestructuraServidorById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(infraestructuraServidor)
    .where(eq(infraestructuraServidor.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createInfraestructuraServidor(
  data: InsertInfraestructuraServidor
) {
  const db = await getDb();
  if (!db) return undefined;
  await db.insert(infraestructuraServidor).values(data);
  const result = await db
    .select()
    .from(infraestructuraServidor)
    .where(eq(infraestructuraServidor.nombre, data.nombre))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateInfraestructuraServidor(
  id: number,
  data: Partial<InsertInfraestructuraServidor>
) {
  const db = await getDb();
  if (!db) return undefined;
  await db
    .update(infraestructuraServidor)
    .set(data)
    .where(eq(infraestructuraServidor.id, id));
  return getInfraestructuraServidorById(id);
}

export async function deleteInfraestructuraServidor(id: number) {
  const db = await getDb();
  if (!db) return;
  await db
    .delete(infraestructuraServidor)
    .where(eq(infraestructuraServidor.id, id));
}

// Información BD
export async function getInformacionBdList() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(informacionBd);
}

export async function getInformacionBdById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(informacionBd)
    .where(eq(informacionBd.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createInformacionBd(data: InsertInformacionBd) {
  const db = await getDb();
  if (!db) return undefined;
  await db.insert(informacionBd).values(data);
  const result = await db
    .select()
    .from(informacionBd)
    .where(eq(informacionBd.nombre, data.nombre))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateInformacionBd(
  id: number,
  data: Partial<InsertInformacionBd>
) {
  const db = await getDb();
  if (!db) return undefined;
  await db.update(informacionBd).set(data).where(eq(informacionBd.id, id));
  return getInformacionBdById(id);
}

export async function deleteInformacionBd(id: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(informacionBd).where(eq(informacionBd.id, id));
}

// Infra Red Balanceo
export async function getInfraRedBalanceoList() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(infraRedBalanceo);
}

export async function getInfraRedBalanceoById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(infraRedBalanceo)
    .where(eq(infraRedBalanceo.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createInfraRedBalanceo(data: InsertInfraRedBalanceo) {
  const db = await getDb();
  if (!db) return undefined;
  await db.insert(infraRedBalanceo).values(data);
  const result = await db
    .select()
    .from(infraRedBalanceo)
    .where(eq(infraRedBalanceo.nombre, data.nombre))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateInfraRedBalanceo(
  id: number,
  data: Partial<InsertInfraRedBalanceo>
) {
  const db = await getDb();
  if (!db) return undefined;
  await db
    .update(infraRedBalanceo)
    .set(data)
    .where(eq(infraRedBalanceo.id, id));
  return getInfraRedBalanceoById(id);
}

export async function deleteInfraRedBalanceo(id: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(infraRedBalanceo).where(eq(infraRedBalanceo.id, id));
}

// Seguridad BD
export async function getSeguridadBdList() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(seguridadBd);
}

export async function getSeguridadBdById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(seguridadBd)
    .where(eq(seguridadBd.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createSeguridadBd(data: InsertSeguridadBd) {
  const db = await getDb();
  if (!db) return undefined;
  await db.insert(seguridadBd).values(data);
  const result = await db
    .select()
    .from(seguridadBd)
    .where(eq(seguridadBd.nombre, data.nombre))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateSeguridadBd(
  id: number,
  data: Partial<InsertSeguridadBd>
) {
  const db = await getDb();
  if (!db) return undefined;
  await db.update(seguridadBd).set(data).where(eq(seguridadBd.id, id));
  return getSeguridadBdById(id);
}

export async function deleteSeguridadBd(id: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(seguridadBd).where(eq(seguridadBd.id, id));
}

// Dashboard stats
export async function getDashboardStats() {
  const db = await getDb();
  if (!db) return null;

  const [
    negocioCount,
    aplicacionesCount,
    infraestructuraCount,
    informacionBdCount,
    infraRedCount,
    seguridadCount,
    recentAudits,
  ] = await Promise.all([
    db.select().from(negocioSistema),
    db.select().from(aplicacionesSistema),
    db.select().from(infraestructuraServidor),
    db.select().from(informacionBd),
    db.select().from(infraRedBalanceo),
    db.select().from(seguridadBd),
    db.select().from(auditoriaLog).orderBy((t) => desc(t.timestamp)).limit(10),
  ]);

  return {
    negocioSistema: negocioCount.length,
    aplicacionesSistema: aplicacionesCount.length,
    infraestructuraServidor: infraestructuraCount.length,
    informacionBd: informacionBdCount.length,
    infraRedBalanceo: infraRedCount.length,
    seguridadBd: seguridadCount.length,
    recentAudits,
  };
}
