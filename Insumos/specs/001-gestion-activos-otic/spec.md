# Especificación de la característica: Módulo v1 de gestión de activos OTIC

**Rama de la característica**: `001-gestion-activos-otic`

**Creado**: 2026-07-08

**Estado**: Borrador

**Entrada**: Descripción del usuario: "Módulo v1 de gestión de activos OTIC: crear, editar y listar activos con validación, control de serial único, auditoría de cambios y filtros por estado/criticidad. Incluir criterios de aceptación medibles y casos de borde de validación."

## Escenarios de usuario y pruebas *(obligatorio)*

<!--
  IMPORTANTE: Las historias de usuario deben PRIORITIZARSE como recorridos de usuario ordenados por importancia.
  Cada historia de usuario/recorrido debe ser PROBABLEMENTE PROBABLE - lo que significa que si implementas solo una de ellas,
  aún debe entregar un MVP viable (Producto Mínimo Viable) que aporte valor.

  Asigna prioridades (P1, P2, P3, etc.) a cada historia, donde P1 es la más crítica.
  Piensa en cada historia como una porción independiente de funcionalidad que puede:
  - desarrollarse de forma independiente
  - probarse de forma independiente
  - desplegarse de forma independiente
  - demostrarse a los usuarios de forma independiente
-->

### Historia de usuario 1 - Alta de activos con validación y auditoría (Prioridad: P1)

Como administrador de inventario, puedo crear activos con campos obligatorios y reglas de validación para mantener datos completos, consistentes y auditables desde el primer registro.

**Por qué esta prioridad**: Sin alta confiable no existe base de inventario válida para operar el resto del módulo.

**Prueba independiente**: Puede validarse creando activos desde UI y API con escenarios válidos e inválidos, verificando persistencia correcta, bloqueo de serial duplicado y registro de auditoría.

**Escenarios de aceptación**:

1. **Dado** un administrador autenticado, **cuando** registra un activo con todos los campos obligatorios válidos, **entonces** el sistema crea el activo y muestra confirmación de éxito.
2. **Dado** un serial ya existente, **cuando** intenta registrar un nuevo activo con ese mismo serial, **entonces** el sistema rechaza la operación con mensaje claro y no crea registro.

---

### Historia de usuario 2 - Edición de activos con historial de cambios (Prioridad: P2)

Como administrador de inventario, puedo editar activos existentes para mantener la información actualizada sin perder trazabilidad de los cambios.

**Por qué esta prioridad**: El inventario pierde vigencia si no se actualiza; la auditoría evita cambios opacos.

**Prueba independiente**: Puede verificarse editando campos de un activo y comprobando actualización de datos, validaciones, y eventos de auditoría con antes/después.

**Escenarios de aceptación**:

1. **Dado** un activo existente, **cuando** el administrador modifica ubicación, responsable o estado, **entonces** el sistema guarda cambios válidos y registra bitácora de modificación.

---

### Historia de usuario 3 - Listado y búsqueda operativa de activos (Prioridad: P3)

Como usuario operativo autorizado, puedo listar, buscar y filtrar activos por estado y criticidad para ubicar rápidamente los equipos requeridos.

**Por qué esta prioridad**: El valor del inventario depende de poder consultar activos de forma ágil para soporte y operación.

**Prueba independiente**: Puede probarse cargando datos de ejemplo y aplicando búsqueda y filtros para verificar resultados correctos y tiempos de respuesta.

**Escenarios de aceptación**:

1. **Dado** un inventario con activos registrados, **cuando** el usuario busca por serial o filtra por estado/criticidad, **entonces** el sistema devuelve únicamente coincidencias correctas.

---

### Casos de borde

<!--
  ACCIÓN REQUERIDA: El contenido en esta sección representa marcadores de posición.
  Complétalos con los casos de borde adecuados.
-->

- ¿Qué sucede cuando dos solicitudes concurrentes intentan crear activos con el mismo serial?
- ¿Cómo maneja el sistema fechas de compra futuras o con formato inválido?
- ¿Qué ocurre si se intenta editar un activo inexistente o sin permisos?
- ¿Qué pasa cuando los campos de texto superan la longitud máxima permitida?
- ¿Cómo responde el sistema ante catálogos inválidos de estado o criticidad?

## Requisitos *(obligatorio)*

<!--
  ACCIÓN REQUERIDA: El contenido en esta sección representa marcadores de posición.
  Complétalos con los requisitos funcionales correctos.
-->

### Requisitos funcionales

- **RF-001**: El sistema DEBE permitir crear activos con campos obligatorios: tipo, marca, modelo, serial, ubicación, responsable, estado, criticidad y fecha de compra.
- **RF-002**: El sistema DEBE validar que el serial sea único en creación y edición.
- **RF-003**: El sistema DEBE permitir editar activos existentes manteniendo integridad de datos.
- **RF-004**: El sistema DEBE registrar auditoría de alta y modificación con usuario, fecha/hora, origen y detalle de cambios.
- **RF-005**: El sistema DEBE exponer listado con búsqueda por serial, nombre/modelo y ubicación.
- **RF-006**: El sistema DEBE permitir filtrar el listado por estado y criticidad.
- **RF-007**: El sistema DEBE mostrar errores de validación claros sin perder datos ingresados en UI.
- **RF-008**: El sistema DEBE rechazar cambios cuando el usuario no tenga permisos suficientes.
- **RF-009**: El sistema DEBE responder con códigos y mensajes de error consistentes en API.

### Entidades clave *(incluye si la característica implica datos)*

- **Activo**: Representa un recurso inventariable con identidad operativa (serial) y atributos técnicos/administrativos.
- **EventoAuditoriaActivo**: Representa una evidencia de acción sobre activos (crear/editar), incluyendo actor, marca temporal, origen y cambios.
- **CatalogoEstadoActivo**: Define estados permitidos para operación (ej. activo, en mantenimiento, de baja lógica).
- **CatalogoCriticidad**: Define nivel de impacto operativo para priorización.

## Criterios de éxito *(obligatorio)*

<!--
  ACCIÓN REQUERIDA: Define criterios de éxito medibles.
  Deben ser independientes de la tecnología y medibles.
-->

### Resultados medibles

- **CE-001**: 100 % de intentos de alta con datos válidos crean el activo correctamente en UI y API.
- **CE-002**: 100 % de intentos con serial duplicado son rechazados sin crear registros.
- **CE-003**: 100 % de altas y ediciones exitosas generan al menos un evento de auditoría consultable.
- **CE-004**: Un usuario autorizado encuentra un activo objetivo en máximo 3 acciones (buscar/filtrar).
- **CE-005**: El listado filtrado responde en menos de 2 segundos con una base de hasta 10,000 activos.

## Suposiciones

<!--
  ACCIÓN REQUERIDA: El contenido en esta sección representa marcadores de posición.
  Complétalos con las suposiciones adecuadas según valores predeterminados razonables
  elegidos cuando la descripción de la característica no especificó ciertos detalles.
-->

- Los usuarios del módulo acceden por red interna estable y cuentan con autenticación local existente.
- El alcance v1 excluye importación masiva, reportes analíticos y notificaciones automáticas.
- Se reutilizan frontend React + TypeScript, backend Node.js con tRPC y capa de datos con Drizzle.
- El catálogo de usuarios/responsables proviene de fuentes ya existentes en el sistema.
