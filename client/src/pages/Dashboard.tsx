import { trpc } from "@/lib/trpc";
import { Spinner } from "@/components/ui/spinner";
import { useState, useMemo, useEffect } from "react";
import InventoryDataTable from "@/components/InventoryDataTable";

type DashboardItem = Record<string, unknown> & { dominio: string };

const DASHBOARD_PREFS_KEY = "otic.dashboard.prefs.v1";

type DashboardPrefs = {
  filterDominio: string;
  searchTerm: string;
  showAllColumns: boolean;
};

function readDashboardPrefs(): DashboardPrefs {
  if (typeof window === "undefined") {
    return { filterDominio: "TODOS", searchTerm: "", showAllColumns: false };
  }

  try {
    const raw = localStorage.getItem(DASHBOARD_PREFS_KEY);
    if (!raw) {
      return { filterDominio: "TODOS", searchTerm: "", showAllColumns: false };
    }

    const parsed = JSON.parse(raw) as Partial<DashboardPrefs>;
    return {
      filterDominio: parsed.filterDominio || "TODOS",
      searchTerm: parsed.searchTerm || "",
      showAllColumns: Boolean(parsed.showAllColumns),
    };
  } catch {
    return { filterDominio: "TODOS", searchTerm: "", showAllColumns: false };
  }
}

export default function Dashboard() {
  const [filterDominio, setFilterDominio] = useState<string>(() => readDashboardPrefs().filterDominio);
  const [searchTerm, setSearchTerm] = useState<string>(() => readDashboardPrefs().searchTerm);
  const [showAllColumns, setShowAllColumns] = useState(() => readDashboardPrefs().showAllColumns);

  // Queries para cada dominio
  const negocioSistemaQuery = trpc.negocioSistema.list.useQuery();
  const aplicacionesQuery = trpc.aplicacionesSistema.list.useQuery();
  const servidoresQuery = trpc.infraestructuraServidor.list.useQuery();
  const bdQuery = trpc.informacionBd.list.useQuery();
  const redBalanceoQuery = trpc.infraRedBalanceo.list.useQuery();
  const seguridadBdQuery = trpc.seguridadBd.list.useQuery();

  const isLoading =
    negocioSistemaQuery.isLoading ||
    aplicacionesQuery.isLoading ||
    servidoresQuery.isLoading ||
    bdQuery.isLoading ||
    redBalanceoQuery.isLoading ||
    seguridadBdQuery.isLoading;

  // Datos dummy con TODOS los campos
  const dummyNegocioSistema = [
    {
      dominio: "NEGOCIO",
      idRegistro: 1,
      nombre: "Herramienta de Acción Climática",
      version: "1.0",
      sigla: "HAC",
      fechaInicio: "2024-01-01",
      descripcion: "Herramienta de Acción Climática",
      categoria: "MISIONAL",
      tipoProceso: "DESARROLLO INTERNO IN HOUSE",
      dependencia: "DIRECCIÓN DEL CAMBIO CLIMÁTICO",
      administradorFuncional: "VICKY GUERRERO",
      administradorTecnico: "EDUARDO",
      contactoSoporte: "N/A",
      estado: "ACTIVO",
      responsableFuncional: "CARLOS CENTENO",
      licenciamiento: "PROPIEDAD DE LA ENTIDAD",
      fechaDiligenciamiento: "03/06/2026",
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date("2024-07-10"),
    },
  ];

  const dummyAplicaciones = [
    {
      dominio: "APLICACIONES",
      idRegistro: 1,
      nombre: "Herramienta de Acción Climática",
      version: "1.0",
      lenguajeProgramacion: "ANGULAR",
      tipoDesarrollo: "DESARROLLO INTERNO IN HOUSE",
      descripcion: "Front End",
      fabricante: "ITIM ENGINEERING SAS",
      sistemasInteroperabilidad: "N/A",
      integracionesExternas: "N/A",
      urlProduccion: "HAC.MINAMBIENTE.GOV.CO",
      urlDev: "N/A",
      urlPruebas: "TEST-HAC.MINAMBIENTE.GOV.CO",
      urlDocumentacionTecnica: "N/A",
      tipoLicenciamiento: "SOFTWARE CODIGO ABIERTO",
      estadoLicenciamiento: "N/A",
      vencimientoLicencia: "SIN SOPORTE",
      proveedor: "N/A",
      vencimientoSoporte: "SIN SOPORTE",
      estado: "ACTIVO",
      createdAt: new Date("2024-01-10"),
      updatedAt: new Date("2024-07-08"),
    },
  ];

  const dummyServidores = [
    {
      dominio: "INFRAESTRUCTURA",
      idRegistro: 1,
      nombre: "prod_containers_01-ec2_back",
      ipPublica: "3.81.165.87",
      ipPrivada: "10.0.1.173",
      ipv6Publica: "N/A",
      ipv6Privada: "N/A",
      sistemaOperativo: "LINUX",
      almacenamiento: "250 GB",
      tipoInstancia: "EC2",
      puerto: "2727",
      proveedorCloud: "AWS",
      region: "us-east-1",
      regionDr: "N/A",
      ambiente: "PRODUCCIÓN",
      dbms: "DOCKER",
      balanceador: "prod-alb1",
      monitoreo: "SI",
      sitioAccesible: "SI",
      sitioConActividad: "SI",
      herramientasMonitoreo: "N/A",
      certificadoSSL: "N/A",
      tipoCertificado: "N/A",
      dominioCertificado: "N/A",
      vencimientoCertificado: "N/A",
      estado: "ACTIVO",
      createdAt: new Date("2024-01-05"),
      updatedAt: new Date("2024-07-09"),
    },
  ];

  const dummyBd = [
    {
      dominio: "BASES DE DATOS",
      idRegistro: 1,
      nombre: "prod-mysql56-rds",
      tipo: "MySQL",
      version: "5.7.44-rds",
      servidor: "prod-mysql56-rds.cky4coq9vo4z.us-east-1.rds.amazonaws.com",
      puerto: "3306",
      cantidadTablas: 36,
      cantidadVariables: 625,
      cantidadRegistros: 1975,
      tamanioCurrent: "10,7 GB",
      crecimientoMensual: "10%",
      entidadInformacion: "MINAMBIENTE",
      clasificaciones: "N/A",
      dataLineage: "N/A",
      herramientaEtl: "N/A",
      slaDisponibilidad: "N/A",
      ambiente: "PRODUCCIÓN",
      proveedorCloud: "AWS",
      region: "us-east-1",
      estado: "ACTIVO",
      createdAt: new Date("2024-01-12"),
      updatedAt: new Date("2024-07-11"),
    },
  ];

  // Consolidar todos los datos
  const allData = [
    ...((negocioSistemaQuery.data as any[])?.map(d => ({ ...d, dominio: "NEGOCIO" })) || dummyNegocioSistema),
    ...((aplicacionesQuery.data as any[])?.map(d => ({ ...d, dominio: "APLICACIONES" })) || dummyAplicaciones),
    ...((servidoresQuery.data as any[])?.map(d => ({ ...d, dominio: "INFRAESTRUCTURA" })) || dummyServidores),
    ...((bdQuery.data as any[])?.map(d => ({ ...d, dominio: "BASES DE DATOS" })) || dummyBd),
    ...((redBalanceoQuery.data as any[])?.map(d => ({ ...d, dominio: "RED" })) || []),
    ...((seguridadBdQuery.data as any[])?.map(d => ({ ...d, dominio: "SEGURIDAD BD" })) || []),
  ] as DashboardItem[];

  // Filtrar datos
  const filteredData = useMemo(() => {
    let result = allData;

    // Filtro por dominio
    if (filterDominio !== "TODOS") {
      result = result.filter(item => item.dominio === filterDominio);
    }

    // Filtro por búsqueda
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(item =>
        Object.values(item).some(value => String(value ?? "").toLowerCase().includes(term))
      );
    }

    return result;
  }, [allData, filterDominio, searchTerm]);

  const getDominioColor = (dominio: string) => {
    const colorMap: { [key: string]: string } = {
      "NEGOCIO": "#1F4E79",
      "BASES DE DATOS": "#375623",
      "APLICACIONES": "#7B2C2C",
      "INFRAESTRUCTURA": "#7F4F24",
    };
    return colorMap[dominio] || "#666666";
  };

  const dominios = useMemo(() => {
    const unique = new Set(allData.map(item => String(item.dominio || "SIN DOMINIO")));
    return ["TODOS", ...Array.from(unique)];
  }, [allData]);

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = { TODOS: allData.length };
    allData.forEach((item) => {
      const domain = String(item.dominio || "SIN DOMINIO");
      counts[domain] = (counts[domain] || 0) + 1;
    });
    return counts;
  }, [allData]);

  const formatColumnLabel = (key: string) =>
    fixMojibake(
      key
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[_-]+/g, " ")
      .trim()
      .toUpperCase()
    )
      .replace(/\bVERSIN\b/g, "VERSIÓN")
      .replace(/\bDESCRIPCIN\b/g, "DESCRIPCIÓN")
      .replace(/\bPRODUCCIN\b/g, "PRODUCCIÓN")
      .replace(/\bINFORMACIN\b/g, "INFORMACIÓN");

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
      .replace(/Ã‘/g, "Ñ");
  }

  const visibleColumns = useMemo(() => {
    const keys = new Set<string>();
    allData.forEach(item => {
      Object.keys(item).forEach(key => keys.add(key));
    });

    const priority = ["dominio", "id", "idRegistro", "nombre", "descripcion", "estado", "createdAt", "updatedAt"];
    const orderedKeys = [
      ...priority.filter(key => keys.has(key)),
      ...Array.from(keys).filter(key => !priority.includes(key)).sort((a, b) => a.localeCompare(b)),
    ];

    return orderedKeys.reduce((acc, key) => {
      acc[key] = formatColumnLabel(key);
      return acc;
    }, {} as Record<string, string>);
  }, [allData]);

  const allColumnKeys = useMemo(
    () => Object.keys(visibleColumns).filter((key) => key !== "dominio"),
    [visibleColumns]
  );

  const defaultColumnPriority = [
    "id",
    "idRegistro",
    "nombre",
    "estado",
    "responsable",
    "descripcion",
    "createdAt",
    "updatedAt",
  ];

  const selectedColumnKeys = useMemo(() => {
    if (showAllColumns) return allColumnKeys;

    const priority = defaultColumnPriority.filter((key) => allColumnKeys.includes(key));
    const rest = allColumnKeys.filter((key) => !priority.includes(key));
    return [...priority, ...rest.slice(0, 8)];
  }, [allColumnKeys, showAllColumns]);

  const formatCellValue = (value: unknown) => {
    if (value === null || value === undefined || value === "") return "-";
    if (value instanceof Date) return value.toLocaleString("es-CO");
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  };

  const escapeCsv = (value: unknown) => {
    const text = formatCellValue(value);
    if (/[",\n]/.test(text)) {
      return `"${text.replace(/"/g, '""')}"`;
    }
    return text;
  };

  const exportFilteredDataToCsv = () => {
    const columns = selectedColumnKeys;
    const header = columns.map((key) => visibleColumns[key] || key).join(",");
    const rows = filteredData.map((item) =>
      columns.map((key) => escapeCsv(item[key])).join(",")
    );

    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `dashboard_otic_${date}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const groupedData = useMemo(() => {
    const groups = new Map<string, DashboardItem[]>();
    filteredData.forEach((item) => {
      const domain = String(item.dominio || "SIN DOMINIO");
      const current = groups.get(domain) ?? [];
      current.push(item);
      groups.set(domain, current);
    });

    const order = dominios.filter((d) => d !== "TODOS");
    return Array.from(groups.entries()).sort((a, b) => {
      const aIndex = order.indexOf(a[0]);
      const bIndex = order.indexOf(b[0]);
      if (aIndex === -1 && bIndex === -1) return a[0].localeCompare(b[0]);
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
  }, [filteredData, dominios]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefs: DashboardPrefs = {
      filterDominio,
      searchTerm,
      showAllColumns,
    };

    localStorage.setItem(DASHBOARD_PREFS_KEY, JSON.stringify(prefs));
  }, [filterDominio, searchTerm, showAllColumns]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="w-full py-8 px-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Inventario Tecnológico OTIC</h1>
        <p className="text-base md:text-lg text-gray-600">Visualiza, filtra y compara registros por dominio de forma rápida.</p>
      </div>

      {/* Resumen rápido */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-600">
          <p className="text-xs font-bold text-gray-500 uppercase">Registros visibles</p>
          <p className="text-2xl font-extrabold text-gray-900">{filteredData.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-slate-600">
          <p className="text-xs font-bold text-gray-500 uppercase">Total registros</p>
          <p className="text-2xl font-extrabold text-gray-900">{allData.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-600">
          <p className="text-xs font-bold text-gray-500 uppercase">Columnas visibles</p>
          <p className="text-2xl font-extrabold text-gray-900">{selectedColumnKeys.length}</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="mb-4">
          <p className="block text-sm font-bold text-gray-700 mb-2">Filtrar por dominio</p>
          <div className="flex flex-wrap gap-2">
            {dominios.map((dominio) => {
              const isActive = filterDominio === dominio;
              return (
                <button
                  key={dominio}
                  type="button"
                  onClick={() => setFilterDominio(dominio)}
                  className={`px-3 py-2 rounded-full text-xs font-bold border transition ${
                    isActive
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300 hover:border-green-600"
                  }`}
                >
                  {dominio} ({domainCounts[dominio] || 0})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Buscar en todos los campos</label>
            <input
              type="text"
              placeholder="Ej: servidor, IP, responsable, versión..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => setShowAllColumns((prev) => !prev)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 font-bold text-sm text-gray-700 hover:border-green-600"
            >
              {showAllColumns ? "Mostrar columnas clave" : "Mostrar todas las columnas"}
            </button>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={exportFilteredDataToCsv}
              className="w-full px-4 py-2 rounded-lg border border-blue-300 bg-blue-50 font-bold text-sm text-blue-700 hover:bg-blue-100"
            >
              Exportar CSV (filtrado)
            </button>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-600">
          Mostrando <span className="font-bold text-green-600">{filteredData.length}</span> de <span className="font-bold">{allData.length}</span> registros y <span className="font-bold">{selectedColumnKeys.length}</span> de <span className="font-bold">{allColumnKeys.length}</span> columnas.
        </div>
      </div>

      {/* Tablas separadas por dominio */}
      <div className="space-y-6">
        {groupedData.map(([domain, records]) => (
          <InventoryDataTable
            key={domain}
            domain={domain}
            records={records}
            columnKeys={selectedColumnKeys}
            columnLabels={visibleColumns}
            domainColor={getDominioColor(domain)}
          />
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-600">
          No se encontraron registros con los filtros aplicados.
        </div>
      )}
    </div>
  );
}
