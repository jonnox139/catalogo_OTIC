import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, History, FileText, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AuditoriaPage() {
  const { user } = useAuth();
  const { data: audits, isLoading } = trpc.auditoria.list.useQuery({
    limit: 100,
    offset: 0,
  });

  if (!["admin", "dba"].includes(user?.role || "")) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              No tienes permisos para acceder a esta página.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getActionBadge = (action: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      CREATE: "default",
      UPDATE: "secondary",
      DELETE: "destructive",
    };
    return (
      <Badge variant={variants[action] || "default"}>
        {action}
      </Badge>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-8 bg-primary rounded-full" />
            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary/60">Trazabilidad</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Auditoría del Sistema</h1>
          <p className="text-slate-500 font-medium max-w-2xl">
            Registro completo de todas las operaciones. Cada acción es registrada automáticamente con detalles de trazabilidad institucional.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <History className="h-6 w-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-slate-900">{audits?.length || 0}</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Registros Totales</span>
          </div>
        </div>
      </div>

      {/* Controles */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input 
            placeholder="Buscar por tabla, acción o ID..." 
            className="h-12 pl-12 pr-4 bg-white border-slate-200 rounded-2xl focus:ring-primary/20 focus:border-primary transition-all font-medium"
          />
        </div>
        <Button variant="outline" className="h-12 px-6 rounded-2xl border-slate-200 font-bold text-slate-600 gap-2 hover:bg-slate-50">
          <Filter className="h-4 w-4" />
          Filtrar Periodo
        </Button>
      </div>

      {/* Tabla de auditoría */}
      <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Spinner className="h-10 w-10 text-primary" />
              <p className="text-slate-400 font-bold animate-pulse">Cargando registros de auditoría...</p>
            </div>
          ) : audits && audits.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-b border-slate-100">
                    <TableHead className="h-16 px-8 text-xs font-black uppercase tracking-widest text-slate-500">Evento</TableHead>
                    <TableHead className="h-16 px-8 text-xs font-black uppercase tracking-widest text-slate-500">Módulo</TableHead>
                    <TableHead className="h-16 px-8 text-xs font-black uppercase tracking-widest text-slate-500">Cambios</TableHead>
                    <TableHead className="h-16 px-8 text-right text-xs font-black uppercase tracking-widest text-slate-500">Fecha y Hora</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {audits.map((audit) => (
                    <TableRow key={audit.id} className="group hover:bg-slate-50/50 border-b border-slate-50 transition-colors">
                      <TableCell className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          {getActionBadge(audit.action)}
                          <span className="text-xs font-black text-slate-400 uppercase tracking-wider">ID: {audit.recordId}</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-700">{audit.tableName}</span>
                          <span className="text-[10px] font-black text-primary/60 uppercase tracking-widest mt-1">Recurso Institucional</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col gap-1 min-w-[120px]">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Estado Previo</span>
                            {audit.oldValue ? (
                              <div className="px-3 py-2 bg-slate-100 rounded-xl text-[10px] font-mono text-slate-600 truncate max-w-[150px]">
                                {audit.oldValue}
                              </div>
                            ) : (
                              <span className="text-[10px] font-bold text-slate-300 italic">Nulo</span>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-300 shrink-0" />
                          <div className="flex flex-col gap-1 min-w-[120px]">
                            <span className="text-[10px] font-black text-primary/60 uppercase tracking-wider">Nuevo Estado</span>
                            {audit.newValue ? (
                              <div className="px-3 py-2 bg-primary/5 border border-primary/10 rounded-xl text-[10px] font-mono text-primary truncate max-w-[150px]">
                                {audit.newValue}
                              </div>
                            ) : (
                              <span className="text-[10px] font-bold text-slate-300 italic">Nulo</span>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="px-8 py-6 text-right">
                        <div className="flex flex-col items-end">
                          <span className="text-sm font-bold text-slate-700">
                            {formatDistanceToNow(new Date(audit.timestamp), {
                              addSuffix: true,
                              locale: es,
                            })}
                          </span>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mt-1">
                            {new Date(audit.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center px-6">
              <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center mb-6">
                <FileText className="h-10 w-10 text-slate-200" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Sin historial</h3>
              <p className="text-slate-500 mt-2 max-w-xs font-medium">
                No se han registrado operaciones de auditoría en el sistema todavía.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
