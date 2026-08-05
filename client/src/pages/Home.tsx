import { LocalAuthPanel } from "@/components/LocalAuthPanel";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              M
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-600">MINISTERIO DE AMBIENTE</p>
              <p className="text-xs text-gray-500">Inventario OTIC</p>
            </div>
          </div>
          <div className="hidden sm:flex gap-8 text-sm">
            <a href="#inicio" className="text-gray-700 hover:text-green-600 font-medium">Inicio</a>
            <a href="#acerca" className="text-gray-700 hover:text-green-600 font-medium">Sistema</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-40 -mt-40"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white rounded-full -ml-36 -mb-36"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-green-200 text-sm font-semibold uppercase tracking-wider mb-3">
                🌱 Sistema de Gestión
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
                Bienvenido al Inventario Tecnológico OTIC
              </h1>
              <p className="text-lg text-green-100 mb-8">
                Gestión centralizada de la infraestructura tecnológica del Ministerio de Ambiente y Desarrollo Sostenible
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Acceder al Sistema
                </button>
                <button
                  className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                >
                  Más Información
                </button>
              </div>
            </div>

            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 rounded-2xl blur-3xl"></div>
                <div className="relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 p-4 rounded-lg text-center">
                      <p className="text-3xl font-bold mb-1">📊</p>
                      <p className="text-sm">Sistemas</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-lg text-center">
                      <p className="text-3xl font-bold mb-1">🔒</p>
                      <p className="text-sm">Seguridad</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-lg text-center">
                      <p className="text-3xl font-bold mb-1">🗄️</p>
                      <p className="text-sm">Bases Datos</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-lg text-center">
                      <p className="text-3xl font-bold mb-1">🖥️</p>
                      <p className="text-sm">Servidores</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Características Principales</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Herramientas completas para la gestión integral de la infraestructura tecnológica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Gestión Centralizada</h3>
              <p className="text-gray-600 text-sm">Control completo de sistemas, aplicaciones y recursos tecnológicos</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Auditoría y Trazabilidad</h3>
              <p className="text-gray-600 text-sm">Registro detallado de cada cambio para garantizar transparencia</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Reportes y Análisis</h3>
              <p className="text-gray-600 text-sm">Visualización y análisis en tiempo real del estado del inventario</p>
            </div>
          </div>
        </div>
      </section>

      {/* Login Section */}
      <section id="login-section" className="py-20 bg-white">
        <div className="max-w-md mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Iniciar Sesión</h2>
            <p className="text-gray-600">Accede con tus credenciales</p>
          </div>

          <LocalAuthPanel
            authConfigured={false}
            onSuccess={() => {
              window.location.href = "/dashboard";
            }}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold">
                  M
                </div>
                <span className="font-semibold">OTIC MinAmbiente</span>
              </div>
              <p className="text-sm text-gray-400">
                Sistema de Gestión de Inventario Tecnológico
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-green-500">Inicio</a></li>
                <li><a href="#" className="text-gray-400 hover:text-green-500">Documentación</a></li>
                <li><a href="#" className="text-gray-400 hover:text-green-500">Soporte</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contacto</h4>
              <p className="text-sm text-gray-400">
                Oficina de Tecnologías de la Información y Comunicaciones<br />
                Ministerio de Ambiente y Desarrollo Sostenible
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-sm text-gray-400 text-center">
            <p>&copy; 2026 Ministerio de Ambiente y Desarrollo Sostenible. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
