import { LocalAuthPanel } from "@/components/LocalAuthPanel";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.9),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#f1f5f9_100%)] px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-xl">
        <div className="overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-white shadow-[0_28px_110px_-42px_rgba(15,23,42,0.25)] ring-1 ring-white/70">
          <div className="bg-gradient-to-b from-emerald-50 via-emerald-50 to-white px-8 py-10 text-center sm:px-10">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-200 bg-white text-emerald-600 shadow-sm">
              <span className="text-3xl">A</span>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.45em] text-emerald-700">
              Inventario OTIC MinAmbiente
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Bienvenido
            </h1>
            <p className="mt-3 text-sm font-medium text-emerald-700">
              Ministerio de Ambiente y Desarrollo Sostenible
            </p>
          </div>

          <div className="border-t border-slate-100 bg-white p-6 sm:p-8">
            <LocalAuthPanel
              authConfigured={false}
              onSuccess={() => {
                window.location.href = "/dashboard";
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
