# Plan de implementación: Módulo v1 de gestión de activos OTIC

**Rama**: `001-gestion-activos-otic` | **Fecha**: 2026-07-08 | **Especificación**: `/specs/001-gestion-activos-otic/spec.md`

**Entrada**: Especificación de la característica desde `/specs/001-gestion-activos-otic/spec.md`

**Nota**: Esta plantilla se completa con el comando `/speckit.plan`. Consulta `.specify/templates/plan-template.md` para el flujo de ejecución.

## Resumen

Implementar un módulo v1 para crear, editar y listar activos con validación fuerte, serial único, auditoría obligatoria y filtros operativos. El enfoque técnico se apoya en contratos tRPC tipados, validación compartida y persistencia relacional para reducir deriva entre cliente y servidor.

## Contexto técnico

<!--
  ACCIÓN REQUERIDA: Reemplaza el contenido de esta sección con los detalles técnicos
  del proyecto. La estructura aquí se presenta en calidad orientativa para guiar
  el proceso de iteración.
-->

**Idioma/Versión**: TypeScript (frontend React + backend Node.js)

**Dependencias principales**: React, tRPC, Drizzle ORM, Tailwind CSS

**Almacenamiento**: MySQL mediante Drizzle

**Pruebas**: Vitest en backend y pruebas de integración por rutas tRPC

**Plataforma objetivo**: Aplicación web interna (desktop y móvil responsive)

**Tipo de proyecto**: Aplicación web full-stack

**Metas de rendimiento**: Búsqueda y filtrado de activos <2 s para hasta 10,000 registros

**Restricciones**: Mantener auditoría obligatoria, serial único, y mensajes de error sin exponer datos sensibles

**Escala/Alcance**: Módulo v1 de activos para operación OTIC; fuera de alcance: importación masiva y reportes avanzados

## Verificación de la Constitución

*PUERTA: Debe aprobarse antes de la investigación de Fase 0. Volver a verificar después del diseño de Fase 1.*

- Integridad y transparencia de datos: toda mutación de activos registra auditoría con actor, fecha y origen.
- Operaciones seguras por defecto: rutas protegidas y mensajes de error controlados.
- Calidad incremental: implementación por historias independientes con criterios medibles.
- Arquitectura mantenible: cambios acotados a `client/`, `server/`, `shared/` y `drizzle/`.
- Visibilidad operativa: registrar errores de validación y eventos de auditoría consultables.

## Estructura del proyecto

### Documentación (esta característica)

```text
specs/001-gestion-activos-otic/
├── plan.md              # Este archivo (salida del comando /speckit.plan)
├── research.md          # Salida de Fase 0 (comando /speckit.plan)
├── data-model.md        # Salida de Fase 1 (comando /speckit.plan)
├── quickstart.md        # Salida de Fase 1 (comando /speckit.plan)
├── contracts/           # Salida de Fase 1 (comando /speckit.plan)
└── tasks.md             # Salida de Fase 2 (comando /speckit.tasks; NO creado por /speckit.plan)
```

### Código fuente (raíz del repositorio)
<!--
  ACCIÓN REQUERIDA: Reemplaza el árbol de marcadores de posición de abajo con
  la estructura concreta para esta característica. Elimina opciones no usadas y
  expande la estructura elegida con rutas reales (p. ej., apps/admin,
  packages/algo). El plan entregado no debe incluir etiquetas de Opción.
-->

```text
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

drizzle/
└── schema y migraciones

shared/
└── tipos y constantes compartidas

```

**Decisión de estructura**: Se adopta estructura de aplicación web existente (`client/`, `server/`, `shared/`, `drizzle/`) para minimizar cambios estructurales y mantener coherencia con la constitución.

## Seguimiento de complejidad

No se anticipan violaciones a la constitución en esta característica.
