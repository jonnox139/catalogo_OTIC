import { useMemo } from "react";

type InventoryRecord = Record<string, unknown>;

type InventoryDataTableProps = {
  domain: string;
  records: InventoryRecord[];
  columnKeys: string[];
  columnLabels: Record<string, string>;
  domainColor: string;
};

const badgeKeys = new Set(["estado", "ambiente", "criticidad", "categoria"]);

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

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function valueToText(value: unknown): string {
  if (value === null || value === undefined || value === "") return "-";
  if (value instanceof Date) return formatDate(value.toISOString());
  if (typeof value === "object") return JSON.stringify(value);

  const text = String(value);
  const fixed = fixMojibake(text);
  const looksIso = /^\d{4}-\d{2}-\d{2}(T|\s)/.test(fixed);
  if (looksIso) return formatDate(fixed);

  return fixed;
}

function badgeClass(value: string): string {
  const normalized = value.toLowerCase();

  if (normalized.includes("activo") || normalized.includes("producci") || normalized.includes("estrat")) {
    return "bg-emerald-100 text-emerald-800 border-emerald-200";
  }
  if (normalized.includes("mantenimiento") || normalized.includes("prueba") || normalized.includes("qa")) {
    return "bg-amber-100 text-amber-800 border-amber-200";
  }
  if (normalized.includes("inactivo") || normalized.includes("baja") || normalized.includes("error")) {
    return "bg-rose-100 text-rose-800 border-rose-200";
  }

  return "bg-slate-100 text-slate-800 border-slate-200";
}

export default function InventoryDataTable({
  domain,
  records,
  columnKeys,
  columnLabels,
  domainColor,
}: InventoryDataTableProps) {
  const stickyKey = useMemo(() => {
    if (columnKeys.includes("nombre")) return "nombre";
    if (columnKeys.includes("idRegistro")) return "idRegistro";
    if (columnKeys.includes("id")) return "id";
    return columnKeys[0];
  }, [columnKeys]);

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <header className="px-4 py-3 text-white font-black tracking-wide" style={{ backgroundColor: domainColor }}>
        DOMINIO: {valueToText(domain)} ({records.length})
      </header>

      <div className="overflow-x-auto max-h-[58vh] custom-scroll">
        <table className="min-w-full border-collapse text-xs">
          <thead>
            <tr className="bg-slate-900 text-white">
              {columnKeys.map((key) => (
                <th
                  key={`${domain}-${key}`}
                  className={`sticky top-0 px-3 py-3 text-left font-extrabold border border-slate-700 whitespace-nowrap z-20 ${
                    key === stickyKey ? "left-0 z-30" : ""
                  }`}
                  style={{ backgroundColor: key === stickyKey ? "#0f172a" : "#111827" }}
                >
                  {columnLabels[key] || key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((record, idx) => (
              <tr
                key={`${domain}-${record.idRegistro ?? record.id ?? idx}`}
                className={`border-b border-slate-200 ${idx % 2 === 0 ? "bg-slate-50" : "bg-white"} hover:bg-sky-50/60 transition-colors`}
              >
                {columnKeys.map((key) => {
                  const value = valueToText(record[key]);
                  const showBadge = badgeKeys.has(key) && value !== "-";

                  return (
                    <td
                      key={`${domain}-${record.idRegistro ?? record.id ?? idx}-${key}`}
                      className={`px-3 py-2 border border-slate-200 align-top ${key === stickyKey ? "sticky left-0 z-10" : ""}`}
                      style={{ backgroundColor: key === stickyKey ? (idx % 2 === 0 ? "#f8fafc" : "#ffffff") : undefined }}
                    >
                      {showBadge ? (
                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-bold ${badgeClass(value)}`}>
                          {value}
                        </span>
                      ) : (
                        <span className="whitespace-nowrap text-slate-700">{value}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
