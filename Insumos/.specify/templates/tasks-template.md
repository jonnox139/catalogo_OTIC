---

description: "Plantilla de lista de tareas para implementación de características"
---

# Tareas: [NOMBRE DE LA CARACTERÍSTICA]

**Entrada**: Documentos de diseño desde `/specs/[###-feature-name]/`

**Prerrequisitos**: plan.md (requerido), spec.md (requerido para historias de usuario), research.md, data-model.md, contracts/

**Pruebas**: Los ejemplos de abajo incluyen tareas de prueba. Las pruebas son OPCIONALES; inclúyelas solo si se solicitan explícitamente en la especificación de la característica.

**Organización**: Las tareas se agrupan por historia de usuario para habilitar la implementación y validación independiente de cada historia.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: Puede ejecutarse en paralelo (archivos distintos, sin dependencias)
- **[Historia]**: A qué historia de usuario pertenece esta tarea (p. ej., US1, US2, US3)
- Incluye rutas exactas de archivo en las descripciones

## Convenciones de rutas

- **Proyecto único**: `src/`, `tests/` en la raíz del repositorio
- **Aplicación web**: `backend/src/`, `frontend/src/`
- **Móvil**: `api/src/`, `ios/src/` o `android/src/`
- Las rutas mostradas abajo asumen proyecto único; ajústalas según la estructura de `plan.md`

<!--
  ============================================================================
  IMPORTANTE: Las tareas de abajo son TAREAS DE EJEMPLO solo con fines ilustrativos.

  El comando /speckit.tasks DEBE reemplazarlas por tareas reales basadas en:
  - Historias de usuario de spec.md (con sus prioridades P1, P2, P3...)
  - Requisitos de la característica en plan.md
  - Entidades de data-model.md
  - Endpoints de contracts/

  Las tareas DEBEN organizarse por historia de usuario para que cada historia pueda:
  - Implementarse de forma independiente
  - Probarse de forma independiente
  - Entregarse como un incremento de MVP

  NO conserves estas tareas de ejemplo en el archivo tasks.md generado.
  ============================================================================
-->

## Fase 1: Configuración (Infraestructura compartida)

**Propósito**: Inicialización del proyecto y estructura básica

- [ ] T001 Crear la estructura del proyecto según el plan de implementación
- [ ] T002 Inicializar el proyecto [lenguaje] con dependencias de [framework]
- [ ] T003 [P] Configurar herramientas de linting y formateo

---

## Fase 2: Fundacional (Prerrequisitos bloqueantes)

**Propósito**: Infraestructura base que DEBE completarse antes de implementar CUALQUIER historia de usuario

**⚠️ CRÍTICO**: No se puede iniciar trabajo de historias de usuario hasta completar esta fase

Ejemplos de tareas fundacionales (ajusta según tu proyecto):

- [ ] T004 Configurar esquema de base de datos y marco de migraciones
- [ ] T005 [P] Implementar marco de autenticación/autorización
- [ ] T006 [P] Configurar enrutamiento de API y estructura de middleware
- [ ] T007 Crear modelos/entidades base de los que dependan todas las historias
- [ ] T008 Configurar infraestructura de manejo de errores y logging
- [ ] T009 Configurar la gestión de configuración de entornos

**Punto de control**: Base lista; la implementación de historias de usuario ya puede iniciar en paralelo

---

## Fase 3: Historia de usuario 1 - [Título] (Prioridad: P1) 🎯 MVP

**Objetivo**: [Descripción breve de lo que entrega esta historia]

**Prueba independiente**: [Cómo verificar que esta historia funciona por sí sola]

### Pruebas para la Historia de Usuario 1 (OPCIONAL: solo si se solicitaron pruebas) ⚠️

> **NOTA: Escribe estas pruebas PRIMERO y asegúrate de que FALLEN antes de implementar**

- [ ] T010 [P] [US1] Prueba de contrato para [endpoint] en tests/contract/test_[name].py
- [ ] T011 [P] [US1] Prueba de integración para [recorrido de usuario] en tests/integration/test_[name].py

### Implementación para la Historia de Usuario 1

- [ ] T012 [P] [US1] Crear modelo [Entidad1] en src/models/[entity1].py
- [ ] T013 [P] [US1] Crear modelo [Entidad2] en src/models/[entity2].py
- [ ] T014 [US1] Implementar [Servicio] en src/services/[service].py (depende de T012, T013)
- [ ] T015 [US1] Implementar [endpoint/característica] en src/[location]/[file].py
- [ ] T016 [US1] Agregar validación y manejo de errores
- [ ] T017 [US1] Agregar logging para operaciones de la historia de usuario 1

**Punto de control**: En este punto, la Historia de Usuario 1 debe ser totalmente funcional y verificable de forma independiente

---

## Fase 4: Historia de usuario 2 - [Título] (Prioridad: P2)

**Objetivo**: [Descripción breve de lo que entrega esta historia]

**Prueba independiente**: [Cómo verificar que esta historia funciona por sí sola]

### Pruebas para la Historia de Usuario 2 (OPCIONAL: solo si se solicitaron pruebas) ⚠️

- [ ] T018 [P] [US2] Prueba de contrato para [endpoint] en tests/contract/test_[name].py
- [ ] T019 [P] [US2] Prueba de integración para [recorrido de usuario] en tests/integration/test_[name].py

### Implementación para la Historia de Usuario 2

- [ ] T020 [P] [US2] Crear modelo [Entidad] en src/models/[entity].py
- [ ] T021 [US2] Implementar [Servicio] en src/services/[service].py
- [ ] T022 [US2] Implementar [endpoint/característica] en src/[location]/[file].py
- [ ] T023 [US2] Integrar con componentes de la Historia de Usuario 1 (si aplica)

**Punto de control**: En este punto, las Historias de Usuario 1 Y 2 deben funcionar de forma independiente

---

## Fase 5: Historia de usuario 3 - [Título] (Prioridad: P3)

**Objetivo**: [Descripción breve de lo que entrega esta historia]

**Prueba independiente**: [Cómo verificar que esta historia funciona por sí sola]

### Pruebas para la Historia de Usuario 3 (OPCIONAL: solo si se solicitaron pruebas) ⚠️

- [ ] T024 [P] [US3] Prueba de contrato para [endpoint] en tests/contract/test_[name].py
- [ ] T025 [P] [US3] Prueba de integración para [recorrido de usuario] en tests/integration/test_[name].py

### Implementación para la Historia de Usuario 3

- [ ] T026 [P] [US3] Crear modelo [Entidad] en src/models/[entity].py
- [ ] T027 [US3] Implementar [Servicio] en src/services/[service].py
- [ ] T028 [US3] Implementar [endpoint/característica] en src/[location]/[file].py

**Punto de control**: Todas las historias de usuario ya deben ser funcionales de forma independiente

---

[Agrega más fases de historias de usuario según sea necesario, siguiendo el mismo patrón]

---

## Fase N: Pulido y preocupaciones transversales

**Propósito**: Mejoras que impactan múltiples historias de usuario

- [ ] TXXX [P] Actualizaciones de documentación en docs/
- [ ] TXXX Limpieza de código y refactorización
- [ ] TXXX Optimización de rendimiento transversal a todas las historias
- [ ] TXXX [P] Pruebas unitarias adicionales (si se solicitaron) en tests/unit/
- [ ] TXXX Endurecimiento de seguridad
- [ ] TXXX Ejecutar validación de quickstart.md

---

## Dependencias y orden de ejecución

### Dependencias entre fases

- **Configuración (Fase 1)**: Sin dependencias; puede iniciar de inmediato
- **Fundacional (Fase 2)**: Depende de completar Configuración; BLOQUEA todas las historias de usuario
- **Historias de usuario (Fase 3+)**: Todas dependen de completar la fase Fundacional
  - Las historias pueden avanzar en paralelo (si hay capacidad de equipo)
  - O de forma secuencial por prioridad (P1 → P2 → P3)
- **Pulido (Fase final)**: Depende de completar todas las historias de usuario deseadas

### Dependencias entre historias de usuario

- **Historia de Usuario 1 (P1)**: Puede iniciar tras Fundacional (Fase 2); sin dependencias de otras historias
- **Historia de Usuario 2 (P2)**: Puede iniciar tras Fundacional (Fase 2); puede integrarse con US1 pero debe poder probarse de forma independiente
- **Historia de Usuario 3 (P3)**: Puede iniciar tras Fundacional (Fase 2); puede integrarse con US1/US2 pero debe poder probarse de forma independiente

### Dentro de cada historia de usuario

- Las pruebas (si se incluyen) DEBEN escribirse y FALLAR antes de implementar
- Modelos antes que servicios
- Servicios antes que endpoints
- Implementación núcleo antes que integración
- Completar la historia antes de pasar a la siguiente prioridad

### Oportunidades de paralelización

- Todas las tareas de Configuración marcadas [P] pueden ejecutarse en paralelo
- Todas las tareas Fundacionales marcadas [P] pueden ejecutarse en paralelo (dentro de Fase 2)
- Una vez completa la fase Fundacional, todas las historias de usuario pueden iniciar en paralelo (si la capacidad del equipo lo permite)
- Todas las pruebas de una historia marcadas [P] pueden ejecutarse en paralelo
- Los modelos de una historia marcados [P] pueden ejecutarse en paralelo
- Distintas historias pueden trabajarse en paralelo por diferentes miembros del equipo

---

## Ejemplo en paralelo: Historia de Usuario 1

```bash
# Ejecutar juntas todas las pruebas de la Historia de Usuario 1 (si se solicitaron):
Tarea: "Prueba de contrato para [endpoint] en tests/contract/test_[name].py"
Tarea: "Prueba de integración para [recorrido de usuario] en tests/integration/test_[name].py"

# Ejecutar juntos todos los modelos de la Historia de Usuario 1:
Tarea: "Crear modelo [Entidad1] en src/models/[entity1].py"
Tarea: "Crear modelo [Entidad2] en src/models/[entity2].py"
```

---

## Estrategia de implementación

### MVP primero (solo Historia de Usuario 1)

1. Completar Fase 1: Configuración
2. Completar Fase 2: Fundacional (CRÍTICA; bloquea todas las historias)
3. Completar Fase 3: Historia de Usuario 1
4. **DETENER y VALIDAR**: Probar Historia de Usuario 1 de forma independiente
5. Desplegar/demostrar si está lista

### Entrega incremental

1. Completar Configuración + Fundacional → Base lista
2. Agregar Historia de Usuario 1 → Probar de forma independiente → Desplegar/Demo (¡MVP!)
3. Agregar Historia de Usuario 2 → Probar de forma independiente → Desplegar/Demo
4. Agregar Historia de Usuario 3 → Probar de forma independiente → Desplegar/Demo
5. Cada historia agrega valor sin romper las historias previas

### Estrategia de equipo en paralelo

Con múltiples desarrolladores:

1. El equipo completa Configuración + Fundacional en conjunto
2. Una vez finalizada la etapa Fundacional:
   - Desarrollador A: Historia de Usuario 1
   - Desarrollador B: Historia de Usuario 2
   - Desarrollador C: Historia de Usuario 3
3. Las historias se completan e integran de forma independiente

---

## Notas

- Tareas [P] = archivos distintos, sin dependencias
- La etiqueta [Historia] conecta cada tarea con su historia de usuario para trazabilidad
- Cada historia debe poder completarse y probarse de forma independiente
- Verifica que las pruebas fallen antes de implementar
- Haz commit después de cada tarea o grupo lógico
- Detente en cualquier punto de control para validar la historia de forma independiente
- Evita: tareas vagas, conflictos sobre el mismo archivo, dependencias cruzadas entre historias que rompan la independencia
