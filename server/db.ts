import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import fs from "node:fs/promises";
import path from "node:path";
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

type LocalInventoryModuleKey =
  | "negocioSistema"
  | "aplicacionesSistema"
  | "infraestructuraServidor"
  | "informacionBd"
  | "infraRedBalanceo"
  | "seguridadBd";

type LocalInventoryRecord = Record<string, unknown> & { id: number };

type LocalInventoryStore = {
  nextId: number;
  negocioSistema: LocalInventoryRecord[];
  aplicacionesSistema: LocalInventoryRecord[];
  infraestructuraServidor: LocalInventoryRecord[];
  informacionBd: LocalInventoryRecord[];
  infraRedBalanceo: LocalInventoryRecord[];
  seguridadBd: LocalInventoryRecord[];
};

const LOCAL_INVENTORY_STORE_FILE =
  process.env.LOCAL_INVENTORY_STORE_FILE ??
  path.join(process.cwd(), ".local-inventory-store.json");

function createEmptyLocalStore(): LocalInventoryStore {
  return {
    nextId: 1,
    negocioSistema: [],
    aplicacionesSistema: [],
    infraestructuraServidor: [],
    informacionBd: [],
    infraRedBalanceo: [],
    seguridadBd: [],
  };
}

async function readLocalInventoryStore(): Promise<LocalInventoryStore> {
  try {
    const contents = await fs.readFile(LOCAL_INVENTORY_STORE_FILE, "utf8");
    const parsed = JSON.parse(contents) as Partial<LocalInventoryStore>;
    return {
      nextId: Number(parsed.nextId ?? 1),
      negocioSistema: Array.isArray(parsed.negocioSistema)
        ? (parsed.negocioSistema as LocalInventoryRecord[])
        : [],
      aplicacionesSistema: Array.isArray(parsed.aplicacionesSistema)
        ? (parsed.aplicacionesSistema as LocalInventoryRecord[])
        : [],
      infraestructuraServidor: Array.isArray(parsed.infraestructuraServidor)
        ? (parsed.infraestructuraServidor as LocalInventoryRecord[])
        : [],
      informacionBd: Array.isArray(parsed.informacionBd)
        ? (parsed.informacionBd as LocalInventoryRecord[])
        : [],
      infraRedBalanceo: Array.isArray(parsed.infraRedBalanceo)
        ? (parsed.infraRedBalanceo as LocalInventoryRecord[])
        : [],
      seguridadBd: Array.isArray(parsed.seguridadBd)
        ? (parsed.seguridadBd as LocalInventoryRecord[])
        : [],
    };
  } catch {
    return createEmptyLocalStore();
  }
}

async function writeLocalInventoryStore(store: LocalInventoryStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_INVENTORY_STORE_FILE), { recursive: true });
  await fs.writeFile(LOCAL_INVENTORY_STORE_FILE, JSON.stringify(store, null, 2), "utf8");
}

async function localList(moduleKey: LocalInventoryModuleKey) {
  const store = await readLocalInventoryStore();
  return [...store[moduleKey]];
}

async function localGetById(moduleKey: LocalInventoryModuleKey, id: number) {
  const store = await readLocalInventoryStore();
  return store[moduleKey].find((row) => row.id === id);
}

async function localCreate(moduleKey: LocalInventoryModuleKey, data: Record<string, unknown>) {
  const store = await readLocalInventoryStore();
  const nombre = String(data.nombre ?? "").trim().toLowerCase();
  if (nombre) {
    const exists = store[moduleKey].some(
      (row) => String(row.nombre ?? "").trim().toLowerCase() === nombre
    );
    if (exists) {
      throw new Error("Registro duplicado por nombre");
    }
  }

  const now = new Date().toISOString();
  const record: LocalInventoryRecord = {
    ...data,
    id: store.nextId++,
    createdAt: now,
    updatedAt: now,
  };

  store[moduleKey].push(record);
  await writeLocalInventoryStore(store);
  return record;
}

async function localUpdate(
  moduleKey: LocalInventoryModuleKey,
  id: number,
  data: Record<string, unknown>
) {
  const store = await readLocalInventoryStore();
  const index = store[moduleKey].findIndex((row) => row.id === id);
  if (index === -1) return undefined;

  const updated: LocalInventoryRecord = {
    ...store[moduleKey][index],
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };

  store[moduleKey][index] = updated;
  await writeLocalInventoryStore(store);
  return updated;
}

async function localDelete(moduleKey: LocalInventoryModuleKey, id: number) {
  const store = await readLocalInventoryStore();
  store[moduleKey] = store[moduleKey].filter((row) => row.id !== id);
  await writeLocalInventoryStore(store);
}

function parseExtraFields(raw: unknown): Record<string, unknown> {
  if (typeof raw !== "string" || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function hydrateExtraFields<T extends Record<string, unknown> & { extraFields?: unknown }>(
  record: T | undefined
) {
  if (!record) return record;
  const extras = parseExtraFields(record.extraFields);
  const { extraFields, ...base } = record;
  return { ...base, ...extras };
}

function hydrateExtraFieldsList<T extends Record<string, unknown> & { extraFields?: unknown }>(
  records: T[]
) {
  return records.map((record) => hydrateExtraFields(record));
}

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
  if (!db) {
    const local = await localList("negocioSistema");
    return hydrateExtraFieldsList(local);
  }
  const records = await db.select().from(negocioSistema);
  return hydrateExtraFieldsList(records);
}

export async function getNegocioSistemaById(id: number) {
  const db = await getDb();
  if (!db) {
    const local = await localGetById("negocioSistema", id);
    return local ? hydrateExtraFields(local) : undefined;
  }
  const result = await db
    .select()
    .from(negocioSistema)
    .where(eq(negocioSistema.id, id))
    .limit(1);
  return result.length > 0 ? hydrateExtraFields(result[0]) : undefined;
}

export async function createNegocioSistema(data: InsertNegocioSistema) {
  const db = await getDb();
  if (!db) {
    return localCreate("negocioSistema", data as Record<string, unknown>);
  }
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
  if (!db) {
    return localUpdate("negocioSistema", id, data as Record<string, unknown>);
  }
  await db.update(negocioSistema).set(data).where(eq(negocioSistema.id, id));
  return getNegocioSistemaById(id);
}

export async function deleteNegocioSistema(id: number) {
  const db = await getDb();
  if (!db) {
    await localDelete("negocioSistema", id);
    return;
  }
  await db.delete(negocioSistema).where(eq(negocioSistema.id, id));
}

// Aplicaciones Sistema
export async function getAplicacionesSistemaList() {
  const db = await getDb();
  if (!db) {
    const local = await localList("aplicacionesSistema");
    return hydrateExtraFieldsList(local);
  }
  const records = await db.select().from(aplicacionesSistema);
  return hydrateExtraFieldsList(records);
}

export async function getAplicacionesSistemaById(id: number) {
  const db = await getDb();
  if (!db) {
    const local = await localGetById("aplicacionesSistema", id);
    return local ? hydrateExtraFields(local) : undefined;
  }
  const result = await db
    .select()
    .from(aplicacionesSistema)
    .where(eq(aplicacionesSistema.id, id))
    .limit(1);
  return result.length > 0 ? hydrateExtraFields(result[0]) : undefined;
}

export async function createAplicacionesSistema(data: InsertAplicacionesSistema) {
  const db = await getDb();
  if (!db) {
    return localCreate("aplicacionesSistema", data as Record<string, unknown>);
  }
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
  if (!db) {
    return localUpdate("aplicacionesSistema", id, data as Record<string, unknown>);
  }
  await db
    .update(aplicacionesSistema)
    .set(data)
    .where(eq(aplicacionesSistema.id, id));
  return getAplicacionesSistemaById(id);
}

export async function deleteAplicacionesSistema(id: number) {
  const db = await getDb();
  if (!db) {
    await localDelete("aplicacionesSistema", id);
    return;
  }
  await db.delete(aplicacionesSistema).where(eq(aplicacionesSistema.id, id));
}

// Infraestructura Servidor
export async function getInfraestructuraServidorList() {
  const db = await getDb();
  if (!db) {
    const local = await localList("infraestructuraServidor");
    return hydrateExtraFieldsList(local);
  }
  const records = await db.select().from(infraestructuraServidor);
  return hydrateExtraFieldsList(records);
}

export async function getInfraestructuraServidorById(id: number) {
  const db = await getDb();
  if (!db) {
    const local = await localGetById("infraestructuraServidor", id);
    return local ? hydrateExtraFields(local) : undefined;
  }
  const result = await db
    .select()
    .from(infraestructuraServidor)
    .where(eq(infraestructuraServidor.id, id))
    .limit(1);
  return result.length > 0 ? hydrateExtraFields(result[0]) : undefined;
}

export async function createInfraestructuraServidor(
  data: InsertInfraestructuraServidor
) {
  const db = await getDb();
  if (!db) {
    return localCreate("infraestructuraServidor", data as Record<string, unknown>);
  }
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
  if (!db) {
    return localUpdate("infraestructuraServidor", id, data as Record<string, unknown>);
  }
  await db
    .update(infraestructuraServidor)
    .set(data)
    .where(eq(infraestructuraServidor.id, id));
  return getInfraestructuraServidorById(id);
}

export async function deleteInfraestructuraServidor(id: number) {
  const db = await getDb();
  if (!db) {
    await localDelete("infraestructuraServidor", id);
    return;
  }
  await db
    .delete(infraestructuraServidor)
    .where(eq(infraestructuraServidor.id, id));
}

// Información BD
export async function getInformacionBdList() {
  const db = await getDb();
  if (!db) {
    const local = await localList("informacionBd");
    return hydrateExtraFieldsList(local);
  }
  const records = await db.select().from(informacionBd);
  return hydrateExtraFieldsList(records);
}

export async function getInformacionBdById(id: number) {
  const db = await getDb();
  if (!db) {
    const local = await localGetById("informacionBd", id);
    return local ? hydrateExtraFields(local) : undefined;
  }
  const result = await db
    .select()
    .from(informacionBd)
    .where(eq(informacionBd.id, id))
    .limit(1);
  return result.length > 0 ? hydrateExtraFields(result[0]) : undefined;
}

export async function createInformacionBd(data: InsertInformacionBd) {
  const db = await getDb();
  if (!db) {
    return localCreate("informacionBd", data as Record<string, unknown>);
  }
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
  if (!db) {
    return localUpdate("informacionBd", id, data as Record<string, unknown>);
  }
  await db.update(informacionBd).set(data).where(eq(informacionBd.id, id));
  return getInformacionBdById(id);
}

export async function deleteInformacionBd(id: number) {
  const db = await getDb();
  if (!db) {
    await localDelete("informacionBd", id);
    return;
  }
  await db.delete(informacionBd).where(eq(informacionBd.id, id));
}

// Infra Red Balanceo
export async function getInfraRedBalanceoList() {
  const db = await getDb();
  if (!db) {
    const local = await localList("infraRedBalanceo");
    return hydrateExtraFieldsList(local);
  }
  const records = await db.select().from(infraRedBalanceo);
  return hydrateExtraFieldsList(records);
}

export async function getInfraRedBalanceoById(id: number) {
  const db = await getDb();
  if (!db) {
    const local = await localGetById("infraRedBalanceo", id);
    return local ? hydrateExtraFields(local) : undefined;
  }
  const result = await db
    .select()
    .from(infraRedBalanceo)
    .where(eq(infraRedBalanceo.id, id))
    .limit(1);
  return result.length > 0 ? hydrateExtraFields(result[0]) : undefined;
}

export async function createInfraRedBalanceo(data: InsertInfraRedBalanceo) {
  const db = await getDb();
  if (!db) {
    return localCreate("infraRedBalanceo", data as Record<string, unknown>);
  }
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
  if (!db) {
    return localUpdate("infraRedBalanceo", id, data as Record<string, unknown>);
  }
  await db
    .update(infraRedBalanceo)
    .set(data)
    .where(eq(infraRedBalanceo.id, id));
  return getInfraRedBalanceoById(id);
}

export async function deleteInfraRedBalanceo(id: number) {
  const db = await getDb();
  if (!db) {
    await localDelete("infraRedBalanceo", id);
    return;
  }
  await db.delete(infraRedBalanceo).where(eq(infraRedBalanceo.id, id));
}

// Seguridad BD
export async function getSeguridadBdList() {
  const db = await getDb();
  if (!db) {
    const local = await localList("seguridadBd");
    return hydrateExtraFieldsList(local);
  }
  const records = await db.select().from(seguridadBd);
  return hydrateExtraFieldsList(records);
}

export async function getSeguridadBdById(id: number) {
  const db = await getDb();
  if (!db) {
    const local = await localGetById("seguridadBd", id);
    return local ? hydrateExtraFields(local) : undefined;
  }
  const result = await db
    .select()
    .from(seguridadBd)
    .where(eq(seguridadBd.id, id))
    .limit(1);
  return result.length > 0 ? hydrateExtraFields(result[0]) : undefined;
}

export async function createSeguridadBd(data: InsertSeguridadBd) {
  const db = await getDb();
  if (!db) {
    return localCreate("seguridadBd", data as Record<string, unknown>);
  }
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
  if (!db) {
    return localUpdate("seguridadBd", id, data as Record<string, unknown>);
  }
  await db.update(seguridadBd).set(data).where(eq(seguridadBd.id, id));
  return getSeguridadBdById(id);
}

export async function deleteSeguridadBd(id: number) {
  const db = await getDb();
  if (!db) {
    await localDelete("seguridadBd", id);
    return;
  }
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
