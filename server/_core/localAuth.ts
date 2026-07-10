import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Express, Request, Response } from "express";
import { getSessionCookieOptions } from "./cookies";
import { authenticateLocalUser, ensureSeedAdmin, registerLocalUser } from "./localAuthStore";

function getBody(req: Request): Promise<Record<string, unknown>> {
    if (req.body && typeof req.body === "object") {
        return Promise.resolve(req.body as Record<string, unknown>);
    }

    return new Promise((resolve, reject) => {
        let raw = "";
        req.setEncoding("utf8");
        req.on("data", (chunk) => {
            raw += chunk;
        });
        req.on("end", () => {
            try {
                resolve(raw ? JSON.parse(raw) : {});
            } catch {
                resolve({});
            }
        });
        req.on("error", reject);
    });
}

export function registerLocalAuthRoutes(app: Express) {
    app.post("/api/auth/local/register", async (req: Request, res: Response) => {
        try {
            await ensureSeedAdmin();
            const body = await getBody(req);
            const user = await registerLocalUser({
                username: String(body.username || "").trim(),
                password: String(body.password || "").trim(),
                name: String(body.name || "").trim(),
                email: String(body.email || "").trim(),
                role: (body.role as any) || "user",
            });
            res.json({ success: true, user });
        } catch (error) {
            res.status(400).json({ success: false, error: error instanceof Error ? error.message : "Error" });
        }
    });

    app.post("/api/auth/local/login", async (req: Request, res: Response) => {
        try {
            await ensureSeedAdmin();
            const body = await getBody(req);
            const user = await authenticateLocalUser(String(body.username || ""), String(body.password || ""));
            if (!user) {
                res.status(401).json({ success: false, error: "Credenciales inválidas" });
                return;
            }

            const cookieOptions = getSessionCookieOptions(req);
            res.cookie(COOKIE_NAME, `local:${user.username}`, {
                ...cookieOptions,
                maxAge: ONE_YEAR_MS,
            });
            res.json({ success: true, user });
        } catch (error) {
            res.status(400).json({ success: false, error: error instanceof Error ? error.message : "Error" });
        }
    });
}
