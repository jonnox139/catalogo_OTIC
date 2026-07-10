# Catálogo OTIC - Sistema de Inventario TODO

## Fase 1: Esquema de base de datos y migraciones

- [x] Actualizar esquema en drizzle/schema.ts con todas las tablas necesarias
- [x] Generar migraciones SQL con drizzle-kit generate
- [x] Aplicar migraciones a la base de datos
- [x] Verificar que todas las tablas se crearon correctamente

## Fase 2: Backend - API tRPC y control de acceso

- [x] Crear procedimientos tRPC para módulo de Sistemas de Negocio (CRUD)
- [x] Crear procedimientos tRPC para módulo de Aplicaciones (CRUD)
- [x] Crear procedimientos tRPC para módulo de Infraestructura de Servidores (CRUD)
- [x] Crear procedimientos tRPC para módulo de Información de BD (CRUD)
- [x] Crear procedimientos tRPC para módulo de Red y Balanceo (CRUD)
- [x] Crear procedimientos tRPC para módulo de Seguridad de BD (CRUD)
- [x] Implementar auditoría automática en todas las operaciones CRUD
- [x] Crear procedimientos tRPC para gestión de usuarios (crear, editar, desactivar, asignar roles)
- [x] Implementar control de acceso basado en roles (protectedProcedure con validación de roles)
- [x] Crear procedimientos tRPC para consultar auditoría y dashboard

## Fase 3: Frontend - Interfaz de usuario

- [x] Configurar tema visual profesional y minimalista
- [x] Implementar DashboardLayout con navegación lateral
- [x] Crear página de Dashboard con conteo de registros y actividad reciente
- [x] Crear módulo de Sistemas de Negocio (listado y formulario)
- [x] Crear módulo de Aplicaciones (listado y formulario)
- [x] Crear módulo de Infraestructura de Servidores (listado y formulario)
- [x] Crear módulo de Información de BD (listado y formulario)
- [x] Crear módulo de Red y Balanceo (listado y formulario)
- [x] Crear módulo de Seguridad de BD (listado y formulario)
- [x] Crear panel de administración de usuarios
- [x] Crear panel de consulta de auditoría con filtros

## Fase 4: Pruebas y validación

- [x] Escribir tests vitest para procedimientos tRPC
- [x] Probar flujos de autenticación y control de acceso
- [x] Probar operaciones CRUD en todos los módulos
- [x] Validar auditoría automática
- [x] Realizar pruebas de seguridad
- [x] Ajustar interfaz visual según necesidad
- [x] Optimizar rendimiento

## Fase 5: Entrega

- [x] Crear checkpoint final
- [x] Documentar el sistema
- [x] Entregar proyecto al usuario

## Fase 6: Rediseño Frontend (Estilo MinAmbiente)

- [x] Analizar paleta de colores, tipografía y componentes del PDF de referencia
- [x] Definir variables CSS para la nueva paleta de colores (primarios, secundarios, acentos, texto, fondos)
- [x] Seleccionar fuentes tipográficas institucionales (sans-serif)
- [x] Ajustar estilos globales en `client/src/index.css`
- [x] Rediseñar el `DashboardLayout` (sidebar, header) para que coincida con el estilo institucional
- [x] Reemplazar el placeholder del logo/título en `DashboardLayout.tsx` por branding/header institucional final sin comentarios de marcador temporal.
- [x] Completar y unificar el header institucional del layout (desktop y móvil) con estructura visual definitiva acorde al referente.
- [x] Validar visualmente el `DashboardLayout` rediseñado con captura/checkpoint posterior al cambio para confirmar consistencia final.
- [x] Actualizar el `Dashboard` principal con el nuevo lenguaje visual (cards, métricas, actividad reciente)
- [x] Rediseñar los componentes de tabla y formulario en los módulos de inventario
- [x] Implementar iconos y estados visuales consistentes (Hover, Active, Shadow Effects)
- [x] Asegurar la coherencia visual en todas las páginas (Layout, Dashboard, Módulos, Auditoría)
- [x] Realizar pruebas de accesibilidad y responsividad (Optimizado para desktop y móvil)
- [x] Validar el nuevo diseño con el usuario (Continuación de tarea completada)
- [x] Crear checkpoint final del rediseño
