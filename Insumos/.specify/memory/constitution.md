<!--
Informe de sincronización:
- Versión anterior: plantilla sin inicializar
- Nueva versión: 1.0.0
- Principios modificados: añadidos 5 principios centrales, Restricciones Técnicas, Flujo de Desarrollo, Gobernanza
- Plantillas revisadas: .specify/templates/plan-template.md ✅, .specify/templates/spec-template.md ✅, .specify/templates/tasks-template.md ✅
- Seguimiento: ninguno
-->

# Constitución de Inventario OTIC

## Principios fundamentales

### I. Integridad y transparencia de los datos
Todas las actualizaciones del inventario DEBEN ser auditables y rastreables. Cada creación, actualización o eliminación DEBE registrar identidad de usuario, marca de tiempo y origen. La IU y la API DEBEN dejar explícito el estado actual de los datos, y la validación DEBE evitar pérdidas silenciosas o registros inconsistentes.

### II. Operaciones seguras por defecto
La autenticación y autorización DEBEN proteger cada ruta y flujo de importación de datos. La configuración sensible y los secretos NO DEBEN ser comprometidos en el control de versiones. El manejo de errores y los registros DEBEN evitar exponer detalles sensibles mientras preservan diagnósticos accionables.

### III. Calidad incremental
Los cambios DEBEN entregarse en incrementos pequeños y comprobables. La nueva funcionalidad DEBE incluir criterios de aceptación explícitos y controles de regresión. Las mejoras de UX y el comportamiento del backend DEBEN validarse con resultados medibles antes de fusionar.

### IV. Arquitectura mantenible
La implementación DEBE preservar la separación entre frontend, backend y tipos compartidos. Los tipos compartidos y la validación de esquemas DEBEN reducir la deriva entre cliente y servidor. La estructura del repositorio DEBE permanecer clara y extensible para futuros módulos de funcionalidad.

### V. Visibilidad operativa
El sistema DEBE proporcionar visibilidad de auditorías, fallas y salud de despliegue. Los registros, mensajes al usuario y alertas DEBEN ser accionables. Los flujos de desarrollo local y despliegue DEBEN incluir comprobaciones simples de conectividad de base de datos, configuración de autenticación y disponibilidad de servicios.

## Restricciones técnicas
El proyecto DEBE mantener un frontend en React + TypeScript con backend en Node.js y base de datos MySQL. Tailwind CSS, tRPC y Drizzle ORM SON componentes preferidos. La estructura existente `/client`, `/server`, `/shared` y `/drizzle` DEBE conservarse a menos que surja una necesidad arquitectónica más fuerte.

## Flujo de desarrollo
El trabajo DEBE planificarse, revisarse y documentarse mediante artefactos del proyecto. Los cambios importantes DEBEN comenzar con una especificación o plan y reflejarse en tareas. Los pull requests DEBEN referenciar los principios de la constitución cuando afecten seguridad, integridad de datos, auditabilidad o preocupaciones transversales.

### Regla obligatoria de idioma
Todo artefacto del proyecto, incluyendo especificaciones, documentación y comunicación oficial, DEBE redactarse en español. Esta regla se aplica a todos los documentos generados dentro de este repositorio.

## Gobernanza
Esta constitución ES el documento de gobernanza autorizado para el proyecto Insumos. Las desviaciones REQUIEREN revisión explícita y una enmienda documentada. Las enmiendas DEBEN actualizar la versión y las fechas. Los miembros del equipo DEBEN consultar este documento cuando las decisiones afecten alcance, arquitectura o despliegue.

**Versión**: 1.0.0 | **Ratificada**: 2026-07-03 | **Última enmienda**: 2026-07-03
