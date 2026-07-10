import type { Express, Request, Response } from "express";
import express from "express";
import * as db from "../db";
import { sdk } from "./sdk";

function parseCsv(text: string) {
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length === 0) return [];

    // Simple CSV parser that handles quoted fields
    const parseLine = (line: string) => {
        const result: string[] = [];
        let cur = "";
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') {
                if (inQuotes && line[i + 1] === '"') {
                    cur += '"';
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (ch === ',' && !inQuotes) {
                result.push(cur);
                cur = "";
            } else {
                cur += ch;
            }
        }
        result.push(cur);
        return result.map((s) => s.trim());
    };

    const headers = parseLine(lines[0]).map((h) => h.trim());
    const rows = lines.slice(1).map((l) => {
        const cols = parseLine(l);
        const obj: Record<string, string> = {};
        for (let i = 0; i < headers.length; i++) {
            obj[headers[i]] = cols[i] ?? "";
        }
        return obj;
    });

    return rows;
}

type CreateFn = (data: any) => Promise<any>;

const moduleMap: Record<
    string,
    { create: CreateFn; name: string; allowedFields?: string[] }
> = {
    negocioSistema: { create: db.createNegocioSistema, name: "negocioSistema" },
    aplicacionesSistema: { create: db.createAplicacionesSistema, name: "aplicacionesSistema" },
    infraestructuraServidor: { create: db.createInfraestructuraServidor, name: "infraestructuraServidor" },
    informacionBd: { create: db.createInformacionBd, name: "informacionBd" },
    infraRedBalanceo: { create: db.createInfraRedBalanceo, name: "infraRedBalanceo" },
    seguridadBd: { create: db.createSeguridadBd, name: "seguridadBd" },
};

export function registerCsvImportRoutes(app: Express) {
    app.post(
        "/api/import/csv",
        express.text({ type: ["text/*", "application/csv"], limit: "10mb" }),
        async (req: Request, res: Response) => {
            try {
                // Authenticate request
                let user;
                try {
                    user = await sdk.authenticateRequest(req as any);
                } catch (err) {
                    res.status(403).json({ error: "Unauthorized" });
                    return;
                }

                const moduleKey = String(req.query.module || "").toString();
                if (!moduleKey || !moduleMap[moduleKey]) {
                    res.status(400).json({ error: "Missing or invalid module query param" });
                    return;
                }

                const csvText = typeof req.body === "string" ? req.body : "";
                if (!csvText) {
                    res.status(400).json({ error: "Empty CSV body" });
                    return;
                }

                const rows = parseCsv(csvText);
                const mapper = moduleMap[moduleKey];

                const inserted: any[] = [];
                const errors: any[] = [];

                for (let idx = 0; idx < rows.length; idx++) {
                    const row = rows[idx];
                    try {
                        // Only pass keys that are non-empty
                        const payload: Record<string, any> = {};
                        for (const [k, v] of Object.entries(row)) {
                            if (v !== undefined && v !== null && String(v).trim() !== "") {
                                payload[k] = v;
                            }
                        }

                        // Call the module-specific create function
                        const created = await mapper.create(payload as any);
                        inserted.push(created ?? payload);
                    } catch (err) {
                        errors.push({ row: idx + 1, error: String(err) });
                    }
                }

                res.json({ success: true, insertedCount: inserted.length, errors, inserted });
            } catch (err) {
                console.error("[CSV Import] error:", err);
                res.status(500).json({ error: "Import failed" });
            }
        }
    );
}
