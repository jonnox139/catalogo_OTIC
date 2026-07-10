import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const tempFiles: string[] = [];

afterEach(async () => {
    await Promise.all(tempFiles.splice(0).map((file) => fs.rm(file, { force: true })));
});

describe("local auth store", () => {
    it("seeds an admin user and allows creating and authenticating another user", async () => {
        const tempPath = path.join(os.tmpdir(), `local-auth-${Date.now()}-${Math.random()}.json`);
        tempFiles.push(tempPath);
        process.env.LOCAL_AUTH_STORE_FILE = tempPath;

        const { ensureSeedAdmin, registerLocalUser, authenticateLocalUser } = await import("./_core/localAuthStore");

        const admin = ensureSeedAdmin();
        expect(admin.username).toBe("ojsegura");
        expect(admin.role).toBe("admin");

        const created = registerLocalUser({
            username: "testuser",
            password: "abc123",
            name: "Test User",
            email: "test@example.com",
            role: "user",
        });

        expect(created?.username).toBe("testuser");
        expect(created?.role).toBe("user");
        expect(authenticateLocalUser("ojsegura", "123456")?.username).toBe("ojsegura");
        expect(authenticateLocalUser("testuser", "abc123")?.username).toBe("testuser");
    });
});
