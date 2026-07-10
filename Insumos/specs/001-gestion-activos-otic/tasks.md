# Tareas: Módulo v1 de gestión de activos OTIC

**Entrada**: Documentos de diseño desde `/specs/001-gestion-activos-otic/`

**Prerrequisitos**: plan.md, spec.md

## Fase 1: Configuración

- [ ] T001 Definir entidades y campos de `Activo` y auditoría en `drizzle/schema.ts`
- [ ] T002 Preparar migración de base de datos para activos y bitácora en `drizzle/migrations/`
- [ ] T003 [P] Definir tipos compartidos de activo en `shared/types.ts`

## Fase 2: Fundacional

- [ ] T004 Implementar validadores de entrada para crear/editar activo en `server/_core/systemRouter.ts`
- [ ] T005 [P] Implementar control de serial único a nivel de servicio y persistencia en `server/storage.ts`
- [ ] T006 [P] Implementar registro de auditoría de cambios en `server/storage.ts`
- [ ] T007 Configurar respuestas de error consistentes para validación y permisos en `server/_core/trpc.ts`

## Fase 3: Historia de Usuario 1 - Alta de activos (P1)

**Prueba independiente**: Crear activo válido e inválido desde UI/API, validar serial único y auditoría.

- [ ] T008 [P] [US1] Agregar endpoint/mutación de creación de activo en `server/routers.ts`
- [ ] T009 [US1] Implementar formulario de alta en `client/src/pages/InventoryModule.tsx`
- [ ] T010 [US1] Agregar mensajes de validación por campo sin pérdida de datos en `client/src/pages/InventoryModule.tsx`
- [ ] T011 [US1] Registrar evento de auditoría al crear activo en `server/storage.ts`

## Fase 4: Historia de Usuario 2 - Edición de activos (P2)

**Prueba independiente**: Editar activo existente, validar reglas y confirmar bitácora de cambios.

- [ ] T012 [P] [US2] Agregar mutación de edición de activo en `server/routers.ts`
- [ ] T013 [US2] Implementar vista/modal de edición de activo en `client/src/pages/InventoryModule.tsx`
- [ ] T014 [US2] Registrar detalle de cambios antes/después en auditoría en `server/storage.ts`

## Fase 5: Historia de Usuario 3 - Listado, búsqueda y filtros (P3)

**Prueba independiente**: Buscar por serial/modelo/ubicación y filtrar por estado/criticidad con resultados correctos.

- [ ] T015 [P] [US3] Implementar consulta de listado con filtros y búsqueda en `server/routers.ts`
- [ ] T016 [US3] Implementar UI de filtros por estado y criticidad en `client/src/pages/InventoryModule.tsx`
- [ ] T017 [US3] Implementar búsqueda por serial, nombre/modelo y ubicación en `client/src/pages/InventoryModule.tsx`

## Fase 6: Validación y cierre

- [ ] T018 [P] Agregar pruebas de integración backend para creación, edición y serial único en `server/inventory.test.ts`
- [ ] T019 [P] Agregar pruebas de auditoría en `server/inventory.test.ts`
- [ ] T020 Ejecutar validación final de build y pruebas (`pnpm test`, `pnpm build`) y registrar resultados en `specs/001-gestion-activos-otic/quickstart.md`

## Dependencias

- T004-T007 dependen de T001-T003.
- US1 depende de fundacionales.
- US2 depende de US1 para reutilizar reglas y entidades.
- US3 depende de fundacionales y puede ejecutarse en paralelo con US2 parcialmente.

## Estrategia MVP

1. Completar Fase 1 y Fase 2.
2. Entregar US1 (alta + validación + auditoría).
3. Validar y demostrar MVP.
4. Continuar con US2 y US3.
