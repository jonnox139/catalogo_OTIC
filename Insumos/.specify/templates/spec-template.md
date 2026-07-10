# Especificación de la característica: [NOMBRE DE LA CARACTERÍSTICA]

**Rama de la característica**: `[###-feature-name]`

**Creado**: [FECHA]

**Estado**: Borrador

**Entrada**: Descripción del usuario: "$ARGUMENTS"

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

### Historia de usuario 1 - [Título breve] (Prioridad: P1)

[Describe este recorrido de usuario en lenguaje sencillo]

**Por qué esta prioridad**: [Explica el valor y por qué tiene este nivel de prioridad]

**Prueba independiente**: [Describe cómo se puede probar de forma independiente - p. ej., "Puede probarse completamente mediante [acción específica] y entrega [valor específico]"]

**Escenarios de aceptación**:

1. **Dado** [estado inicial], **cuando** [acción], **entonces** [resultado esperado]
2. **Dado** [estado inicial], **cuando** [acción], **entonces** [resultado esperado]

---

### Historia de usuario 2 - [Título breve] (Prioridad: P2)

[Describe este recorrido de usuario en lenguaje sencillo]

**Por qué esta prioridad**: [Explica el valor y por qué tiene este nivel de prioridad]

**Prueba independiente**: [Describe cómo se puede probar de forma independiente]

**Escenarios de aceptación**:

1. **Dado** [estado inicial], **cuando** [acción], **entonces** [resultado esperado]

---

### Historia de usuario 3 - [Título breve] (Prioridad: P3)

[Describe este recorrido de usuario en lenguaje sencillo]

**Por qué esta prioridad**: [Explica el valor y por qué tiene este nivel de prioridad]

**Prueba independiente**: [Describe cómo se puede probar de forma independiente]

**Escenarios de aceptación**:

1. **Dado** [estado inicial], **cuando** [acción], **entonces** [resultado esperado]

---

[Añade más historias de usuario según sea necesario, cada una con su prioridad asignada]

### Casos de borde

<!--
  ACCIÓN REQUERIDA: El contenido en esta sección representa marcadores de posición.
  Complétalos con los casos de borde adecuados.
-->

- ¿Qué sucede cuando [condición límite]?
- ¿Cómo maneja el sistema [escenario de error]?

## Requisitos *(obligatorio)*

<!--
  ACCIÓN REQUERIDA: El contenido en esta sección representa marcadores de posición.
  Complétalos con los requisitos funcionales correctos.
-->

### Requisitos funcionales

- **RF-001**: El sistema DEBE [capacidad específica, p. ej., "permitir que los usuarios creen cuentas"]
- **RF-002**: El sistema DEBE [capacidad específica, p. ej., "validar direcciones de correo"]
- **RF-003**: Los usuarios DEBEN poder [interacción clave, p. ej., "restablecer su contraseña"]
- **RF-004**: El sistema DEBE [requisito de datos, p. ej., "persistir preferencias de usuario"]
- **RF-005**: El sistema DEBE [comportamiento, p. ej., "registrar todos los eventos de seguridad"]

*Ejemplo de marcado de requisitos poco claros:*

- **RF-006**: El sistema DEBE autenticar usuarios mediante [NECESITA ACLARACIÓN: método de autenticación no especificado - correo/contraseña, SSO, OAuth?]
- **RF-007**: El sistema DEBE conservar los datos de usuario durante [NECESITA ACLARACIÓN: período de retención no especificado]

### Entidades clave *(incluye si la característica implica datos)*

- **[Entidad 1]**: [Qué representa, atributos clave sin implementación]
- **[Entidad 2]**: [Qué representa, relaciones con otras entidades]

## Criterios de éxito *(obligatorio)*

<!--
  ACCIÓN REQUERIDA: Define criterios de éxito medibles.
  Deben ser independientes de la tecnología y medibles.
-->

### Resultados medibles

- **CE-001**: [Métrica medible, p. ej., "Los usuarios pueden completar la creación de cuenta en menos de 2 minutos"]
- **CE-002**: [Métrica medible, p. ej., "El sistema maneja 1000 usuarios concurrentes sin degradación"]
- **CE-003**: [Métrica de satisfacción del usuario, p. ej., "90 % de usuarios completan la tarea principal en el primer intento"]
- **CE-004**: [Métrica de negocio, p. ej., "Reducir en 50 % los tickets de soporte relacionados con [X]"]

## Suposiciones

<!--
  ACCIÓN REQUERIDA: El contenido en esta sección representa marcadores de posición.
  Complétalos con las suposiciones adecuadas según valores predeterminados razonables
  elegidos cuando la descripción de la característica no especificó ciertos detalles.
-->

- [Suposición sobre los usuarios objetivo, p. ej., "Los usuarios tienen conectividad estable a Internet"]
- [Suposición sobre los límites del alcance, p. ej., "El soporte móvil está fuera de alcance para la v1"]
- [Suposición sobre datos/entorno, p. ej., "Se reutilizará el sistema de autenticación existente"]
- [Dependencia de un sistema/servicio existente, p. ej., "Requiere acceso a la API de perfil de usuario existente"]
