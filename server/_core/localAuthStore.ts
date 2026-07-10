import fs from "node:fs/promises";
import path from "node:path";

export type LocalUser = {
    id: number;
    username: string;
    password: string;
    name: string;
    email: string;
    role: "user" | "admin" | "dba" | "analista" | "operador";
};

type LocalAuthStore = {
    users: LocalUser[];
};

const DEFAULT_STORE_FILE = process.env.LOCAL_AUTH_STORE_FILE ?? path.join(process.cwd(), ".local-auth-store.json");

function normalizeUser(user: Partial<LocalUser> & { username: string; password: string }): LocalUser {
    return {
        id: user.id ?? Date.now(),
        username: user.username.trim(),
        password: user.password,
        name: user.name?.trim() || user.username.trim(),
        email: user.email?.trim() || "",
        role: user.role ?? "user",
    };
}

async function readStore(): Promise<LocalAuthStore> {
    try {
        const contents = await fs.readFile(DEFAULT_STORE_FILE, "utf8");
        const parsed = JSON.parse(contents) as Partial<LocalAuthStore>;
        return {
            users: Array.isArray(parsed.users) ? parsed.users.map((user) => normalizeUser(user as any)) : [],
        };
    } catch {
        return { users: [] };
    }
}

async function writeStore(store: LocalAuthStore): Promise<void> {
    await fs.mkdir(path.dirname(DEFAULT_STORE_FILE), { recursive: true });
    await fs.writeFile(DEFAULT_STORE_FILE, JSON.stringify(store, null, 2), "utf8");
}

export async function ensureSeedAdmin() {
    const store = await readStore();
    const existing = store.users.find((user) => user.username === "ojsegura");
    if (existing) {
        return existing;
    }

    const admin = normalizeUser({
        username: "ojsegura",
        password: "123456",
        name: "Ojsegura",
        email: "ojsegura@local",
        role: "admin",
    });
    store.users.push(admin);
    await writeStore(store);
    return admin;
}

export async function registerLocalUser(input: {
    username: string;
    password: string;
    name?: string;
    email?: string;
    role?: LocalUser["role"];
}) {
    const store = await readStore();
    if (store.users.some((user) => user.username.toLowerCase() === input.username.toLowerCase())) {
        throw new Error("El usuario ya existe");
    }

    const user = normalizeUser({
        username: input.username,
        password: input.password,
        name: input.name,
        email: input.email,
        role: input.role ?? "user",
    });
    store.users.push(user);
    await writeStore(store);
    return user;
}

export async function authenticateLocalUser(username: string, password: string) {
    const store = await readStore();
    return store.users.find((user) => user.username.toLowerCase() === username.toLowerCase() && user.password === password);
}

export async function getLocalUserByUsername(username: string) {
    const store = await readStore();
    return store.users.find((user) => user.username.toLowerCase() === username.toLowerCase());
}

export async function listLocalUsers() {
    const store = await readStore();
    return store.users;
}
