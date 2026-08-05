import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  username: varchar("username", { length: 255 }).unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "dba", "analista", "operador"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
  active: int("active").default(1).notNull(), // 1 for active, 0 for inactive
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const negocioSistema = mysqlTable("negocio_sistema", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull().unique(),
  descripcion: text("descripcion"),
  responsable: varchar("responsable", { length: 255 }),
  extraFields: text("extra_fields"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NegocioSistema = typeof negocioSistema.$inferSelect;
export type InsertNegocioSistema = typeof negocioSistema.$inferInsert;

export const aplicacionesSistema = mysqlTable("aplicaciones_sistema", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull().unique(),
  version: varchar("version", { length: 255 }),
  descripcion: text("descripcion"),
  responsable: varchar("responsable", { length: 255 }),
  extraFields: text("extra_fields"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AplicacionesSistema = typeof aplicacionesSistema.$inferSelect;
export type InsertAplicacionesSistema = typeof aplicacionesSistema.$inferInsert;

export const infraestructuraServidor = mysqlTable("infraestructura_servidor", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull().unique(),
  ip: varchar("ip", { length: 255 }),
  sistemaOperativo: varchar("sistema_operativo", { length: 255 }),
  descripcion: text("descripcion"),
  responsable: varchar("responsable", { length: 255 }),
  extraFields: text("extra_fields"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InfraestructuraServidor = typeof infraestructuraServidor.$inferSelect;
export type InsertInfraestructuraServidor = typeof infraestructuraServidor.$inferInsert;

export const informacionBd = mysqlTable("informacion_bd", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull().unique(),
  tipo: varchar("tipo", { length: 255 }),
  servidor: varchar("servidor", { length: 255 }),
  descripcion: text("descripcion"),
  responsable: varchar("responsable", { length: 255 }),
  extraFields: text("extra_fields"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InformacionBd = typeof informacionBd.$inferSelect;
export type InsertInformacionBd = typeof informacionBd.$inferInsert;

export const infraRedBalanceo = mysqlTable("infra_red_balanceo", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull().unique(),
  tipo: varchar("tipo", { length: 255 }),
  ip: varchar("ip", { length: 255 }),
  descripcion: text("descripcion"),
  responsable: varchar("responsable", { length: 255 }),
  extraFields: text("extra_fields"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InfraRedBalanceo = typeof infraRedBalanceo.$inferSelect;
export type InsertInfraRedBalanceo = typeof infraRedBalanceo.$inferInsert;

export const seguridadBd = mysqlTable("seguridad_bd", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull().unique(),
  tipo: varchar("tipo", { length: 255 }),
  descripcion: text("descripcion"),
  responsable: varchar("responsable", { length: 255 }),
  extraFields: text("extra_fields"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SeguridadBd = typeof seguridadBd.$inferSelect;
export type InsertSeguridadBd = typeof seguridadBd.$inferInsert;

export const auditoriaLog = mysqlTable("auditoria_log", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  action: varchar("action", { length: 255 }).notNull(), // e.g., 'CREATE', 'UPDATE', 'DELETE'
  tableName: varchar("tableName", { length: 255 }).notNull(),
  recordId: int("recordId"), // ID del registro afectado en la tabla
  oldValue: text("oldValue"), // JSON string of old data
  newValue: text("newValue"), // JSON string of new data
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type AuditoriaLog = typeof auditoriaLog.$inferSelect;
export type InsertAuditoriaLog = typeof auditoriaLog.$inferInsert;