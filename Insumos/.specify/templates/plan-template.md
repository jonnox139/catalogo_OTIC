# Plan de implementación: [CARACTERÍSTICA]

**Rama**: `[###-feature-name]` | **Fecha**: [FECHA] | **Especificación**: [enlace]

**Entrada**: Especificación de la característica desde `/specs/[###-feature-name]/spec.md`

**Nota**: Esta plantilla se completa con el comando `/speckit.plan`. Consulta `.specify/templates/plan-template.md` para el flujo de ejecución.

## Resumen

[Extrae de la especificación de la característica: requisito principal + enfoque técnico de la investigación]

## Contexto técnico

<!--
  ACCIÓN REQUERIDA: Reemplaza el contenido de esta sección con los detalles técnicos
  del proyecto. La estructura aquí se presenta en calidad orientativa para guiar
  el proceso de iteración.
-->

**Idioma/Versión**: [p. ej., Python 3.11, Swift 5.9, Rust 1.75 o NECESITA ACLARACIÓN]

**Dependencias principales**: [p. ej., FastAPI, UIKit, LLVM o NECESITA ACLARACIÓN]

**Almacenamiento**: [si aplica, p. ej., PostgreSQL, CoreData, archivos o N/A]

**Pruebas**: [p. ej., pytest, XCTest, cargo test o NECESITA ACLARACIÓN]

**Plataforma objetivo**: [p. ej., servidor Linux, iOS 15+, WASM o NECESITA ACLARACIÓN]

**Tipo de proyecto**: [p. ej., biblioteca/cli/servicio web/aplicación móvil/compilador/aplicación de escritorio o NECESITA ACLARACIÓN]

**Metas de rendimiento**: [específicas del dominio, p. ej., 1000 req/s, 10k líneas/s, 60 fps o NECESITA ACLARACIÓN]

**Restricciones**: [específicas del dominio, p. ej., <200ms p95, <100MB de memoria, capacidad sin conexión o NECESITA ACLARACIÓN]

**Escala/Alcance**: [específico del dominio, p. ej., 10k usuarios, 1M LOC, 50 pantallas o NECESITA ACLARACIÓN]

## Verificación de la Constitución

*PUERTA: Debe aprobarse antes de la investigación de Fase 0. Volver a verificar después del diseño de Fase 1.*

[Puertas determinadas según el archivo de constitución]

## Estructura del proyecto

### Documentación (esta característica)

```text
specs/[###-feature]/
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
# [ELIMINAR SI NO SE USA] Opción 1: Proyecto único (PREDETERMINADO)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [ELIMINAR SI NO SE USA] Opción 2: Aplicación web (cuando se detecta "frontend" + "backend")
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

# [ELIMINAR SI NO SE USA] Opción 3: Móvil + API (cuando se detecta "iOS/Android")
api/
└── [igual que backend arriba]

ios/ o android/
└── [estructura específica de plataforma: módulos de característica, flujos de UI, pruebas de plataforma]

```

**Decisión de estructura**: [Documenta la estructura seleccionada y referencia los directorios reales capturados arriba]

## Seguimiento de complejidad

> **Completa SOLO si la Verificación de la Constitución tiene violaciones que deben justificarse**

| Violación | Por qué es necesaria | Alternativa más simple rechazada porque |
|-----------|----------------------|---------------------------------------|
| [p. ej., 4.º proyecto] | [necesidad actual] | [por qué 3 proyectos son insuficientes] |
| [p. ej., Patrón de repositorio] | [problema específico] | [por qué el acceso directo a la BD es insuficiente] |
