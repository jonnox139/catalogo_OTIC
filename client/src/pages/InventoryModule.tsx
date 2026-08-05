import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Trash2, Edit2, Plus, Search, Filter, Download, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { useRef } from "react";

interface ModuleConfig {
  title: string;
  description: string;
  fields: {
    name: string;
    label: string;
    type: "text" | "textarea" | "email";
    required?: boolean;
  }[];
}

interface Record {
  id: number;
  [key: string]: unknown;
}

interface InventoryModuleProps {
  config: ModuleConfig;
  data: Record[] | undefined;
  isLoading: boolean;
  onCreate: (data: unknown) => Promise<void>;
  onUpdate: (id: number, data: unknown) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  canEdit: boolean;
  canDelete: boolean;
}

export default function InventoryModule({
  config,
  data,
  isLoading,
  onCreate,
  onUpdate,
  onDelete,
  canEdit,
  canDelete,
}: InventoryModuleProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isImporting, setIsImporting] = useState(false);

  const inferModuleKey = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("negocio")) return "negocioSistema";
    if (t.includes("aplicaciones")) return "aplicacionesSistema";
    if (t.includes("infraestructura") || t.includes("servidor")) return "infraestructuraServidor";
    if (t.includes("bd") || t.includes("base") || t.includes("informacion")) return "informacionBd";
    if (t.includes("balanceo") || t.includes("red")) return "infraRedBalanceo";
    if (t.includes("seguridad")) return "seguridadBd";
    return "";
  };

  const handleFileClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsImporting(true);
    try {
      const text = await file.text();
      const moduleKey = inferModuleKey(config.title);
      if (!moduleKey) {
        toast.error("No se pudo inferir el módulo destino para la importación CSV");
        return;
      }

      const resp = await fetch(`/api/import/csv?module=${moduleKey}`, {
        method: "POST",
        headers: { "Content-Type": "text/csv" },
        body: text,
        credentials: "include",
      });
      const result = await resp.json();
      if (!resp.ok) {
        toast.error(result?.error || "Error en la importación CSV");
      } else {
        toast.success(`Importados: ${result.insertedCount || 0}`);
        // opcional: refrescar lista llamando al onCreate/onUpdate o recargar
      }
    } catch (err) {
      toast.error(String(err));
    } finally {
      setIsImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Record>({} as Record);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenDialog = (record?: Record) => {
    if (record) {
      setEditingId(record.id);
      setFormData(record as Record);
    } else {
      setEditingId(null);
      setFormData({} as Record);
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingId(null);
    setFormData({} as Record);
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);

      // Validar campos requeridos
      for (const field of config.fields) {
        if (field.required && !formData[field.name]) {
          toast.error(`El campo ${field.label} es requerido`);
          return;
        }
      }

      if (editingId) {
        await onUpdate(editingId, formData);
        toast.success("Registro actualizado correctamente");
      } else {
        await onCreate(formData);
        toast.success("Registro creado correctamente");
      }

      handleCloseDialog();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Error al guardar el registro"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este registro?")) {
      try {
        await onDelete(id);
        toast.success("Registro eliminado correctamente");
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Error al eliminar el registro"
        );
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-8 bg-primary rounded-full" />
            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary/60">Módulo de Inventario</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">{config.title}</h1>
          <p className="text-slate-500 font-medium max-w-2xl">{config.description}</p>
        </div>
        {canEdit && (
          <Button
            onClick={() => handleOpenDialog()}
            className="h-14 px-8 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold shadow-xl shadow-green-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] gap-3"
            disabled={isLoading}
          >
            <Plus className="h-5 w-5" />
            Nuevo Registro
          </Button>
        )}
      </div>

      {/* Controles de Tabla */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Buscar registros..."
            className="h-12 pl-12 pr-4 bg-white border-slate-200 rounded-2xl focus:ring-primary/20 focus:border-primary transition-all font-medium"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" className="h-12 px-6 rounded-2xl border-slate-200 font-bold text-slate-600 gap-2 hover:bg-slate-50">
            <Filter className="h-4 w-4" />
            Filtros
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="hidden"
          />
          <Button
            variant="outline"
            onClick={handleFileClick}
            className="h-12 px-6 rounded-2xl border-slate-200 font-bold text-slate-600 gap-2 hover:bg-slate-50"
            disabled={isImporting}
          >
            <Download className="h-4 w-4" />
            {isImporting ? "Importando..." : "Importar CSV"}
          </Button>
        </div>
      </div>

      {/* Tabla */}
      <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Spinner className="h-10 w-10 text-primary" />
              <p className="text-slate-400 font-bold animate-pulse">Cargando información...</p>
            </div>
          ) : data && data.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-b border-slate-100">
                    {config.fields.map((field) => (
                      <TableHead key={field.name} className="h-16 px-8 text-xs font-black uppercase tracking-widest text-slate-500">
                        {field.label}
                      </TableHead>
                    ))}
                    {(canEdit || canDelete) && (
                      <TableHead className="h-16 px-8 text-right text-xs font-black uppercase tracking-widest text-slate-500">
                        Acciones
                      </TableHead>
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((record) => (
                    <TableRow key={record.id} className="group hover:bg-slate-50/50 border-b border-slate-50 transition-colors">
                      {config.fields.map((field) => (
                        <TableCell key={field.name} className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-700 group-hover:text-primary transition-colors">
                              {String(record[field.name] || "-").substring(0, 60)}
                            </span>
                            {field.name === 'nombre' && (
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mt-1">ID: {record.id}</span>
                            )}
                          </div>
                        </TableCell>
                      ))}
                      {(canEdit || canDelete) && (
                        <TableCell className="px-8 py-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {canEdit && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleOpenDialog(record)}
                                disabled={isSubmitting}
                                className="h-10 w-10 rounded-xl hover:bg-white hover:text-primary hover:shadow-md transition-all"
                              >
                                <Edit2 className="h-4 w-4" />
                              </Button>
                            )}
                            {canDelete && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(record.id)}
                                disabled={isSubmitting}
                                className="h-10 w-10 rounded-xl hover:bg-white hover:text-destructive hover:shadow-md transition-all"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-10 w-10 rounded-xl hover:bg-white hover:text-primary hover:shadow-md transition-all opacity-0 group-hover:opacity-100"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center px-6">
              <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center mb-6">
                <Plus className="h-10 w-10 text-slate-200" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No hay registros</h3>
              <p className="text-slate-500 mt-2 max-w-xs font-medium">
                Comienza agregando información a este módulo para visualizarla aquí.
              </p>
              {canEdit && (
                <Button
                  onClick={() => handleOpenDialog()}
                  className="mt-8 h-12 px-8 rounded-2xl bg-primary font-bold shadow-lg shadow-primary/20"
                >
                  Crear primer registro
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de formulario */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2rem] border-none shadow-2xl p-0 overflow-y-auto max-h-[80vh]">
          <div
            className="bg-primary p-8 text-white sticky top-0 z-30"
            style={{ backgroundColor: "color-mix(in srgb, color(var(--primary)), black 0%)", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
          >
            <DialogHeader className="relative z-30">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-1 w-6 bg-white/40 rounded-full" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Formulario Institucional</span>
              </div>
              <DialogTitle className="text-3xl font-black">
                {editingId ? "Actualizar" : "Registrar"} {config.title}
              </DialogTitle>
              <p className="text-white/70 font-medium mt-2">Completa la información requerida para continuar.</p>
            </DialogHeader>
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          </div>

          <div className="p-8 space-y-6 bg-white">
            <div className="grid grid-cols-1 gap-6">
              {config.fields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={field.name} className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
                    {field.label}
                    {field.required && <span className="text-destructive ml-1">*</span>}
                  </Label>
                  {field.type === "textarea" ? (
                    <Textarea
                      id={field.name}
                      placeholder={`Ingrese ${field.label.toLowerCase()}...`}
                      className="min-h-[120px] rounded-2xl border-slate-200 focus:ring-primary/20 focus:border-primary font-medium p-4 transition-all"
                      value={(formData[field.name] as string) || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        })
                      }
                      disabled={isSubmitting}
                    />
                  ) : (
                    <Input
                      id={field.name}
                      type={field.type}
                      placeholder={`Ingrese ${field.label.toLowerCase()}...`}
                      className="h-14 rounded-2xl border-slate-200 focus:ring-primary/20 focus:border-primary font-medium px-4 transition-all"
                      value={(formData[field.name] as string) || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        })
                      }
                      disabled={isSubmitting}
                    />
                  )}
                </div>
              ))}
            </div>

            <DialogFooter className="pt-6 flex flex-col sm:flex-row gap-3">
              <Button
                variant="ghost"
                onClick={handleCloseDialog}
                disabled={isSubmitting}
                className="h-14 px-8 rounded-2xl font-bold text-slate-500 hover:bg-slate-50"
              >
                Cancelar Operación
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="h-14 px-10 rounded-2xl bg-green-600 hover:bg-green-700 font-black shadow-xl shadow-green-600/20 flex-1 sm:flex-none"
              >
                {isSubmitting ? <Spinner className="h-5 w-5 mr-2" /> : null}
                {editingId ? "Guardar Cambios" : "Confirmar Registro"}
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
