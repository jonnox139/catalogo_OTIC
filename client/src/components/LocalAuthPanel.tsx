import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";

type LocalAuthPanelProps = {
    authConfigured?: boolean;
    onSuccess?: () => void;
};

export function LocalAuthPanel({ authConfigured = false, onSuccess }: LocalAuthPanelProps) {
    const [username, setUsername] = useState("ojsegura");
    const [password, setPassword] = useState("123456");
    const [loading, setLoading] = useState(false);

    const submit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/auth/local/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
            });

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.error || "No se pudo completar la operación");
            }

            toast.success("Sesión iniciada correctamente");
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
        <Card className="border border-gray-200 bg-white shadow-lg">
            <CardContent className="space-y-5 p-6 sm:p-8">
                <form onSubmit={submit} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="username" className="text-sm font-semibold text-gray-700">
                            Usuario
                        </Label>
                        <Input
                            id="username"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            placeholder="Nombre de usuario"
                            autoComplete="username"
                            required
                            className="h-11 border-gray-300 bg-gray-50 focus:bg-white focus:border-green-500 focus:ring-green-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                                Contraseña
                            </Label>
                            {!authConfigured && (
                                <a href="/forgot-password" className="text-xs font-medium text-green-600 hover:text-green-700 hover:underline">
                                    ¿Olvidaste?
                                </a>
                            )}
                        </div>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            required
                            className="h-11 border-gray-300 bg-gray-50 focus:bg-white focus:border-green-500 focus:ring-green-500"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full h-11 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold shadow-md hover:from-green-700 hover:to-green-800 transition-all disabled:opacity-60"
                    >
                        {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
                    </Button>
                </form>

                <div className="pt-2 border-t border-gray-200">
                    <p className="text-xs text-gray-500 text-center">
                        Acceso seguro • Ministerio de Ambiente y Desarrollo Sostenible
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
