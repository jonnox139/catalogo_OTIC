import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { toast } from "sonner";

type LocalAuthPanelProps = {
    authConfigured?: boolean;
    onSuccess?: () => void;
};

export function LocalAuthPanel({ authConfigured = false, onSuccess }: LocalAuthPanelProps) {
    const [mode, setMode] = useState<"login" | "register">("login");
    const [username, setUsername] = useState("ojsegura");
    const [password, setPassword] = useState("123456");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState<"user" | "admin" | "dba" | "analista" | "operador">("user");
    const [loading, setLoading] = useState(false);

    const submit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);

        try {
            const endpoint = mode === "login" ? "/api/auth/local/login" : "/api/auth/local/register";
            const payload =
                mode === "login"
                    ? { username, password }
                    : { username, password, name, email, role };

            const response = await fetch(endpoint, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.error || "No se pudo completar la operación");
            }

            toast.success(
                mode === "login" ? "Sesión iniciada correctamente" : "Usuario creado correctamente"
            );
            if (onSuccess) {
                onSuccess();
            } else {
                window.location.reload();
            }
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Error inesperado");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="border border-slate-200/80 bg-white shadow-sm">
            <CardContent className="space-y-5 p-6 sm:p-8">
                <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                    <button
                        type="button"
                        className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-all ${mode === "login" ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" : "text-slate-500 hover:text-slate-900"}`}
                        onClick={() => setMode("login")}
                    >
                        Entrar
                    </button>
                    <button
                        type="button"
                        className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-all ${mode === "register" ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" : "text-slate-500 hover:text-slate-900"}`}
                        onClick={() => setMode("register")}
                    >
                        Registrar
                    </button>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="username" className="text-sm font-medium text-slate-700">Usuario</Label>
                        <Input
                            id="username"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            placeholder="ojsegura"
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-sm font-medium text-slate-700">Contraseña</Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="123456"
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    {mode === "register" && (
                        <>
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-sm font-medium text-slate-700">Nombre</Label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    placeholder="Nombre completo"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium text-slate-700">Correo</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="correo@local"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="role" className="text-sm font-medium text-slate-700">Rol</Label>
                                <Select value={role} onValueChange={(value) => setRole(value as any)}>
                                    <SelectTrigger id="role" className="h-10 border-slate-200 bg-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="user">Usuario</SelectItem>
                                        <SelectItem value="operador">Operador</SelectItem>
                                        <SelectItem value="analista">Analista</SelectItem>
                                        <SelectItem value="dba">DBA</SelectItem>
                                        <SelectItem value="admin">Administrador</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </>
                    )}

                    <div className="pt-1 flex justify-center">
                        <Button type="submit" className="h-11 min-w-36 rounded-xl bg-sky-700 px-6 text-white shadow-sm shadow-sky-700/15 hover:bg-sky-800" disabled={loading}>
                            {loading ? "Procesando..." : mode === "login" ? "Entrar" : "Crear usuario"}
                        </Button>
                    </div>
                </form>

                {!authConfigured && (
                    <div className="pt-1 text-sm">
                        <a href="/forgot-password" className="font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-800">¿Olvidaste tu contraseña?</a>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
