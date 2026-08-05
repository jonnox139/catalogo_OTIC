import type { Express, Request, Response } from "express";
import express from "express";
import * as db from "../db";
import { sdk } from "./sdk";

function fixMojibake(text: string): string {
    return text
        .replace(/Ã¡/g, "á")
        .replace(/Ã©/g, "é")
        .replace(/Ã­/g, "í")
        .replace(/Ã³/g, "ó")
        .replace(/Ãº/g, "ú")
        .replace(/Ã/g, "Á")
        .replace(/Ã‰/g, "É")
        .replace(/Ã/g, "Í")
        .replace(/Ã“/g, "Ó")
        .replace(/Ãš/g, "Ú")
        .replace(/Ã±/g, "ñ")
        .replace(/Ã‘/g, "Ñ")
        .replace(/Ã¼/g, "ü")
        .replace(/â€“/g, "-")
        .replace(/â€œ|â€/g, '"')
        .replace(/â€˜|â€™/g, "'");
}

function normalizeHeader(header: string): string {
    const fixed = fixMojibake(header.trim());
    return fixed
        .replace(/\uFEFF/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

function detectDelimiter(headerLine: string): "," | ";" {
    const commaCount = (headerLine.match(/,/g) || []).length;
    const semicolonCount = (headerLine.match(/;/g) || []).length;
    return semicolonCount > commaCount ? ";" : ",";
}

function parseCsv(text: string) {
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length === 0) return [];

    const delimiter = detectDelimiter(lines[0]);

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
            } else if (ch === delimiter && !inQuotes) {
                result.push(cur);
                cur = "";
            } else {
                cur += ch;
            }
        }
        result.push(cur);
        return result.map((s) => fixMojibake(s.trim()));
    };

    const headers = parseLine(lines[0]).map((h) => normalizeHeader(h));
    const rows = lines.slice(1).map((l) => {
        const cols = parseLine(l);
        const obj: Record<string, string> = {};
        for (let i = 0; i < headers.length; i++) {
            obj[headers[i]] = fixMojibake(cols[i] ?? "");
        }
        return obj;
    });

    return rows;
}

type CreateFn = (data: any) => Promise<any>;

type ModuleDefinition = {
    create: CreateFn;
    name: string;
    allowedFields: string[];
};

const moduleMap: Record<
    string,
    ModuleDefinition
> = {
    negocioSistema: {
        create: db.createNegocioSistema,
        name: "negocioSistema",
        allowedFields: ["nombre", "descripcion", "responsable"],
    },
    aplicacionesSistema: {
        create: db.createAplicacionesSistema,
        name: "aplicacionesSistema",
        allowedFields: ["nombre", "version", "descripcion", "responsable"],
    },
    infraestructuraServidor: {
        create: db.createInfraestructuraServidor,
        name: "infraestructuraServidor",
        allowedFields: ["nombre", "ip", "sistemaOperativo", "descripcion", "responsable"],
    },
    informacionBd: {
        create: db.createInformacionBd,
        name: "informacionBd",
        allowedFields: ["nombre", "tipo", "servidor", "descripcion", "responsable"],
    },
    infraRedBalanceo: {
        create: db.createInfraRedBalanceo,
        name: "infraRedBalanceo",
        allowedFields: ["nombre", "tipo", "ip", "descripcion", "responsable"],
    },
    seguridadBd: {
        create: db.createSeguridadBd,
        name: "seguridadBd",
        allowedFields: ["nombre", "tipo", "descripcion", "responsable"],
    },
};

function buildCreatePayload(row: Record<string, string>, allowedFields: string[]) {
    const allowed = new Set(allowedFields);
    const payload: Record<string, any> = {};
    const extraFields: Record<string, string> = {};

    for (const [k, v] of Object.entries(row)) {
        const value = String(v ?? "").trim();
        if (!value) continue;

        if (allowed.has(k)) {
            payload[k] = value;
        } else {
            extraFields[k] = value;
        }
    }

    if (Object.keys(extraFields).length > 0) {
        payload.extraFields = JSON.stringify(extraFields);
    }

    return payload;
}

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
                        const payload = buildCreatePayload(row, mapper.allowedFields);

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
