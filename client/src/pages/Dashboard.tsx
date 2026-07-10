import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import {
  BarChart3,
  Server,
  Database,
  Shield,
  Network,
  Boxes,
  Building2,
  Activity,
  FileText,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: stats, isLoading } = trpc.dashboard.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  const modules = [
    {
      title: "Sistemas de Negocio",
      count: stats?.negocioSistema || 0,
      icon: Building2,
      color: "text-sky-700 bg-sky-50 border-sky-200",
      description: "Gestión de plataformas core",
    },
    {
      title: "Aplicaciones",
      count: stats?.aplicacionesSistema || 0,
      icon: Boxes,
      color: "text-cyan-700 bg-cyan-50 border-cyan-200",
      description: "Inventario de software y apps",
    },
    {
      title: "Servidores",
      count: stats?.infraestructuraServidor || 0,
      icon: Server,
      color: "text-indigo-700 bg-indigo-50 border-indigo-200",
      description: "Infraestructura física y virtual",
    },
    {
      title: "Bases de Datos",
      count: stats?.informacionBd || 0,
      icon: Database,
      color: "text-blue-700 bg-blue-50 border-blue-200",
      description: "Motores e instancias de datos",
    },
    {
      title: "Red y Balanceo",
      count: stats?.infraRedBalanceo || 0,
      icon: Network,
      color: "text-teal-700 bg-teal-50 border-teal-200",
      description: "Topología y conectividad",
    },
    {
      title: "Seguridad BD",
      count: stats?.seguridadBd || 0,
      icon: Shield,
      color: "text-slate-700 bg-slate-100 border-slate-200",
      description: "Políticas y control de acceso",
    },
  ];

  return (
    <div className="space-y-10">
      {/* Encabezado de Bienvenida */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-700 via-blue-700 to-indigo-700 p-8 text-white shadow-2xl shadow-sky-900/20 ring-1 ring-white/10">
        <div className="relative z-10">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Inventario, Minambiente
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-normal text-white/78">
            Bienvenido al Catálogo OTIC de MinAmbiente. Aquí tienes una visión general del estado actual de tu inventario tecnológico.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-wider text-white/65">Total Registros</div>
              <div className="text-3xl font-bold mt-1">
                {(stats?.negocioSistema || 0) + (stats?.aplicacionesSistema || 0) + (stats?.infraestructuraServidor || 0) + (stats?.informacionBd || 0) + (stats?.infraRedBalanceo || 0) + (stats?.seguridadBd || 0)}
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-wider text-white/65">Estado</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xl font-bold">Operativo</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
      </div>

      {/* Grid de módulos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <Card key={module.title} className="group relative overflow-hidden border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className={`absolute top-0 left-0 w-1 h-full bg-current ${module.color.split(' ')[0]}`} />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {module.title}
                  </CardTitle>
                  <p className="text-xs font-medium text-muted-foreground">
                    {module.description}
                  </p>
                </div>
                <div className={`p-3 rounded-2xl border ${module.color} transition-transform group-hover:scale-110 duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex items-baseline gap-2">
                  <div className="text-4xl font-semibold tracking-tight text-slate-900">{module.count}</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground/60">Activos</div>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div className="h-1.5 flex-1 bg-secondary rounded-full overflow-hidden mr-4">
                    <div
                      className={`h-full bg-current transition-all duration-1000 ${module.color.split(' ')[0]}`}
                      style={{ width: `${Math.min((module.count / 50) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground">
                    {Math.min(Math.round((module.count / 50) * 100), 100)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Actividad reciente y Resumen */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 overflow-hidden border border-slate-200/80 bg-white shadow-sm">
          <CardHeader className="border-b bg-slate-50/50 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold">Actividad Reciente</CardTitle>
              </div>
              <button className="text-sm font-semibold text-primary hover:underline">Ver todo</button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {stats?.recentAudits && stats.recentAudits.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {stats.recentAudits.map((audit) => (
                  <div
                    key={audit.id}
                    className="flex items-center justify-between px-8 py-6 hover:bg-slate-50/50 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-white transition-colors border border-transparent group-hover:border-slate-200">
                        <FileText className="h-5 w-5 text-slate-500" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-foreground">
                          {audit.action} en <span className="text-primary">{audit.tableName}</span>
                        </p>
                        <p className="text-xs text-muted-foreground font-medium">
                          Registro ID: <span className="font-mono">{audit.recordId}</span>
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-foreground">
                        {formatDistanceToNow(new Date(audit.timestamp), {
                          addSuffix: true,
                          locale: es,
                        })}
                      </p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mt-1">
                        Hace un momento
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="h-16 w-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                  <Activity className="h-8 w-8 text-slate-300" />
                </div>
                <p className="text-slate-500 font-medium">No hay actividad reciente registrada</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border border-slate-200/80 bg-gradient-to-br from-sky-700 via-blue-700 to-indigo-700 text-white shadow-sm">
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-xl font-semibold">Estado del Sistema</CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="space-y-6 mt-4">
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-sm font-bold">Base de Datos</span>
                </div>
                <span className="text-xs font-black uppercase">Online</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-sm font-bold">Servidor API</span>
                </div>
                <span className="text-xs font-black uppercase">Online</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-sm font-bold">Almacenamiento</span>
                </div>
                <span className="text-xs font-black uppercase">92% Libre</span>
              </div>
            </div>

            <div className="mt-10 rounded-3xl bg-white p-6 text-primary shadow-xl">
              <p className="text-xs font-black uppercase tracking-widest opacity-60">Próximo Backup</p>
              <p className="text-2xl font-black mt-1">Hoy, 23:00</p>
              <button className="mt-6 w-full rounded-2xl bg-primary py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-blue-800">
                Ejecutar Ahora
              </button>
            </div>
          </CardContent>
          <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/5" />
        </Card>
      </div>
    </div>
  );
}
