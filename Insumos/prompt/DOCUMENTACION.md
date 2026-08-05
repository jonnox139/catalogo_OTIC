# Catálogo OTIC - Sistema de Gestión de Activos Tecnológicos

## Descripción General

El **Catálogo OTIC** es una plataforma web completa para la gestión de activos tecnológicos e infraestructura empresarial. Proporciona control de acceso basado en roles, trazabilidad completa de operaciones mediante auditoría automática, y una interfaz intuitiva para administrar siete módulos principales de inventario.

## Características Principales

### 1. **Autenticación y Control de Acceso**

- Autenticación integrada con Manus OAuth
- Cuatro roles diferenciados:
  - **Administrador**: Acceso total al sistema, gestión de usuarios y auditoría
  - **DBA**: Acceso a todos los módulos de inventario y auditoría
  - **Analista**: Acceso de lectura a todos los módulos
  - **Operador**: Acceso limitado a módulos específicos

### 2. **Módulos de Inventario**

#### Sistemas de Negocio

Gestión de sistemas de negocio de la organización con campos:

- Nombre
- Descripción
- Responsable

#### Aplicaciones del Sistema

Registro de aplicaciones y software con campos:

- Nombre
- Versión
- Descripción
- Responsable

#### INFRAESTRUCTURA

Gestión de servidores físicos y virtuales con campos:

- Nombre
- Dirección IP
- Sistema Operativo
- Descripción
- Responsable

#### Información de Bases de Datos

Registro de bases de datos con campos:

- Nombre
- Tipo
- Servidor
- Descripción
- Responsable

#### RED

Gestión de componentes de red con campos:

- Nombre
- Tipo
- Dirección IP
- Descripción
- Responsable

#### Seguridad de Bases de Datos

Gestión de elementos de seguridad con campos:

- Nombre
- Tipo
- Descripción
- Responsable

### 3. **Dashboard**

Panel principal que muestra:

- Conteo de registros por módulo
- Actividad reciente del sistema
- Resumen de operaciones realizadas

### 4. **Auditoría Automática**

Registro automático de todas las operaciones CRUD con:

- Quién realizó la acción (usuario)
- Qué acción se realizó (CREATE, UPDATE, DELETE)
- Cuándo ocurrió (timestamp)
- Valores anteriores y nuevos del registro
- Tabla y ID del registro afectado

### 5. **Administración de Usuarios**

Panel exclusivo para administradores que permite:

- Listar todos los usuarios del sistema
- Editar información de usuarios
- Asignar y cambiar roles
- Desactivar usuarios

## Arquitectura Técnica

### Stack Tecnológico

- **Frontend**: React 19 + Tailwind CSS 4 + TypeScript
- **Backend**: Express 4 + tRPC 11 + Node.js
- **Base de Datos**: MySQL/TiDB
- **ORM**: Drizzle ORM
- **Autenticación**: Manus OAuth
- **Testing**: Vitest

### Estructura de Carpetas

```
otic-inventory/
├── client/                    # Frontend React
│   ├── src/
│   │   ├── pages/            # Páginas de módulos
│   │   ├── components/       # Componentes reutilizables
│   │   ├── App.tsx           # Enrutador principal
│   │   └── index.css         # Estilos globales
│   └── index.html
├── server/                    # Backend Express + tRPC
│   ├── routers.ts            # Procedimientos tRPC
│   ├── db.ts                 # Funciones de base de datos
│   ├── _core/                # Infraestructura
│   └── *.test.ts             # Tests
├── drizzle/                  # Esquema y migraciones
│   └── schema.ts             # Definición de tablas
└── package.json
```

## Flujo de Operaciones

### Crear un Registro

1. Usuario accede a un módulo (ej: Sistemas de Negocio)
2. Hace clic en "Nuevo registro"
3. Completa el formulario
4. Hace clic en "Crear"
5. El sistema:
   - Valida los datos
   - Inserta en la base de datos
   - Registra la acción en auditoría
   - Actualiza la tabla en tiempo real
   - Muestra confirmación al usuario

### Editar un Registro

1. Usuario selecciona un registro de la tabla
2. Hace clic en el icono de edición
3. Modifica los campos
4. Hace clic en "Actualizar"
5. El sistema:
   - Valida los cambios
   - Actualiza en la base de datos
   - Registra en auditoría (con valores anteriores y nuevos)
   - Actualiza la tabla
   - Muestra confirmación

### Eliminar un Registro

1. Usuario hace clic en el icono de eliminación
2. Confirma la acción
3. El sistema:
   - Elimina de la base de datos
   - Registra la eliminación en auditoría
   - Actualiza la tabla
   - Muestra confirmación

## Control de Acceso por Rol

| Acción             | Admin | DBA | Analista | Operador |
| ------------------ | ----- | --- | -------- | -------- |
| Ver módulos        | ✓     | ✓   | ✓        | ✓        |
| Crear registros    | ✓     | ✓   | ✗        | ✗        |
| Editar registros   | ✓     | ✓   | ✗        | ✗        |
| Eliminar registros | ✓     | ✗   | ✗        | ✗        |
| Ver auditoría      | ✓     | ✓   | ✗        | ✗        |
| Gestionar usuarios | ✓     | ✗   | ✗        | ✗        |

## Auditoría y Trazabilidad

Cada operación en el sistema genera un registro de auditoría que incluye:

```json
{
  "id": 1,
  "userId": 1,
  "action": "CREATE",
  "tableName": "negocio_sistema",
  "recordId": 5,
  "oldValue": null,
  "newValue": {
    "id": 5,
    "nombre": "Sistema Ventas",
    "descripcion": "Sistema de gestión de ventas",
    "responsable": "Juan Pérez"
  },
  "timestamp": "2026-06-23T19:40:00.000Z"
}
```

## Interfaz de Usuario

### Navegación Principal

- **Sidebar izquierdo**: Acceso a todos los módulos
- **Encabezado**: Información del usuario y opciones de perfil
- **Contenido principal**: Módulo actual con tabla y formularios

### Componentes Principales

- **Dashboard**: Vista general del sistema
- **Módulos de Inventario**: Tablas con CRUD
- **Panel de Usuarios**: Gestión de acceso
- **Panel de Auditoría**: Historial de operaciones

## Seguridad

### Medidas Implementadas

1. **Autenticación OAuth**: Integración con Manus OAuth
2. **Control de Acceso**: Validación de roles en cada operación
3. **Auditoría**: Registro completo de todas las acciones
4. **Validación de Datos**: Validación en cliente y servidor
5. **Protección CSRF**: Cookies seguras con SameSite

## Pruebas

El sistema incluye 10 tests vitest que validan:

- Autenticación y logout
- Control de acceso por roles
- Operaciones CRUD
- Dashboard y estadísticas
- Auditoría automática

Ejecutar tests:

```bash
pnpm test
```

## Despliegue

El sistema está configurado para despliegue en Manus con:

- Autoscaling automático
- Base de datos MySQL/TiDB
- Hosting serverless
- Dominio personalizable

### Publicar Cambios

1. Crear un checkpoint: `webdev_save_checkpoint`
2. Hacer clic en "Publish" en la interfaz de Manus
3. El sistema se desplegará automáticamente

## Mantenimiento

### Tareas Comunes

**Agregar un nuevo módulo:**

1. Crear tabla en `drizzle/schema.ts`
2. Generar migración: `pnpm drizzle-kit generate`
3. Aplicar migración: `webdev_execute_sql`
4. Crear procedimientos tRPC en `server/routers.ts`
5. Crear página React en `client/src/pages/`
6. Agregar ruta en `client/src/App.tsx`
7. Agregar menú en `client/src/components/DashboardLayout.tsx`

**Cambiar permisos de un rol:**

1. Editar validación de roles en `server/routers.ts`
2. Ejecutar tests para validar
3. Crear checkpoint y publicar

## Soporte y Contacto

Para reportar problemas o sugerencias, contactar al equipo de desarrollo.

---

**Versión**: 1.0.0  
**Última actualización**: 23 de junio de 2026  
**Estado**: Producción
