import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [, setLocation] = useLocation();

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Placeholder: no backend endpoint implemented. Show success toast.
            toast.success("Solicitud recibida. Contacte al administrador para restablecer la contraseña.");
            setEmail("");
        } catch (err) {
            toast.error("No se pudo enviar la solicitud");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md">
                <div className="mb-6">
                    <button
                        onClick={() => setLocation("/")}
                        className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Volver al inicio
                    </button>
                </div>

                <Card className="border border-gray-200 shadow-lg">
                    <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200">
                        <CardTitle className="text-2xl text-gray-900">Recuperar Contraseña</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <p className="text-sm text-gray-600 mb-6">Introduce tu correo registrado y contacta al administrador del sistema para restablecer tu contraseña.</p>
                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Correo Electrónico</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="tu.correo@minambiente.gov.co"
                                    required
                                    className="h-11 border-gray-300 bg-gray-50 focus:bg-white focus:border-green-500 focus:ring-green-500"
                                />
                            </div>
                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full h-11 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-lg transition-all"
                            >
                                {loading ? "Enviando solicitud..." : "Enviar Solicitud"}
                            </Button>
                        </form>

                        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-sm text-blue-800">
                                <strong>Nota:</strong> Contacta a la Oficina de Tecnologías de la Información (OTIC) para restablecer tu contraseña.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
