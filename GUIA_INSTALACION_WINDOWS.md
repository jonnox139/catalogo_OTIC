# Guía de Instalación - Catálogo OTIC en Windows

## Requisitos Previos

✅ **Ya tienes:**
- Visual Studio Code 1.125.0
- Node.js 24.15.0
- Windows 10/11

**Necesitas instalar:**
- MySQL (o usar una base de datos en la nube)
- pnpm (gestor de paquetes)

---

## Paso 1: Instalar pnpm

pnpm es el gestor de paquetes que usa el proyecto (más rápido y eficiente que npm).

### Opción A: Usando npm (recomendado)
```bash
npm install -g pnpm
```

### Opción B: Descargar directo
Ve a https://pnpm.io/installation y descarga el instalador para Windows.

**Verificar instalación:**
```bash
pnpm --version
```

---

## Paso 2: Instalar MySQL (Opcional - Si no tienes base de datos en la nube)

### Opción A: MySQL Community Server (Recomendado)
1. Descarga desde: https://dev.mysql.com/downloads/mysql/
2. Selecciona "Windows (x86, 64-bit)" 
3. Ejecuta el instalador
4. Durante la instalación:
   - Elige "Standalone MySQL Server"
   - Puerto: 3306 (por defecto)
   - Configura una contraseña para el usuario `root`
   - Elige "MySQL as a Windows Service"

### Opción B: MySQL en Docker (Si tienes Docker instalado)
```bash
docker run --name mysql-otic -e MYSQL_ROOT_PASSWORD=tu_contraseña -p 3306:3306 -d mysql:8.0
```

### Opción C: Usar una base de datos en la nube
- Puedes usar servicios como:
  - **PlanetScale** (MySQL compatible): https://planetscale.com
  - **AWS RDS**: https://aws.amazon.com/rds/
  - **Railway**: https://railway.app

---

## Paso 3: Descargar y Extraer el Proyecto

1. **Descarga el archivo ZIP**: `otic-inventory-complete.zip`
2. **Extrae en tu carpeta de proyectos**, por ejemplo:
   ```
   C:\Users\TuUsuario\Documents\Proyectos\otic-inventory
   ```
3. **Abre la carpeta en Visual Studio Code**:
   - Abre VS Code
   - Archivo → Abrir Carpeta
   - Selecciona la carpeta `otic-inventory`

---

## Paso 4: Configurar Variables de Entorno

### Crear archivo `.env.local`

En la raíz del proyecto, crea un archivo llamado `.env.local` con el siguiente contenido:

```env
# Base de Datos
DATABASE_URL=mysql://root:tu_contraseña@localhost:3306/otic_inventory

# OAuth (Manus - Puedes usar valores de prueba)
VITE_APP_ID=test-app-id
OAUTH_SERVER_URL=http://localhost:3000
VITE_OAUTH_PORTAL_URL=http://localhost:3000

# Secretos
JWT_SECRET=tu_secreto_jwt_super_seguro_aqui

# Propietario
OWNER_NAME=Tu Nombre
OWNER_OPEN_ID=owner-id-123

# APIs Manus (Opcional - para características avanzadas)
BUILT_IN_FORGE_API_URL=http://localhost:3000
BUILT_IN_FORGE_API_KEY=test-key
VITE_FRONTEND_FORGE_API_URL=http://localhost:3000
VITE_FRONTEND_FORGE_API_KEY=test-key

# Analytics (Opcional)
VITE_ANALYTICS_ENDPOINT=http://localhost:3000
VITE_ANALYTICS_WEBSITE_ID=test-id

# Título de la aplicación
VITE_APP_TITLE=Catálogo OTIC
```

**⚠️ IMPORTANTE:**
- Reemplaza `tu_contraseña` con la contraseña de MySQL que configuraste
- Si usas una base de datos en la nube, reemplaza la URL completa de `DATABASE_URL`
- Nunca compartas este archivo en repositorios públicos

---

## Paso 5: Crear la Base de Datos

### Opción A: Usando MySQL Command Line (Recomendado)

1. Abre PowerShell o CMD
2. Conecta a MySQL:
   ```bash
   mysql -u root -p
   ```
3. Ingresa tu contraseña
4. Crea la base de datos:
   ```sql
   CREATE DATABASE otic_inventory;
   USE otic_inventory;
   ```

### Opción B: Usando MySQL Workbench
1. Abre MySQL Workbench
2. Conecta con tu servidor MySQL
3. Haz clic derecho en "Schemas"
4. Selecciona "Create Schema"
5. Nombre: `otic_inventory`
6. Haz clic en "Apply"

---

## Paso 6: Instalar Dependencias

En Visual Studio Code, abre la terminal integrada (Ctrl + `) y ejecuta:

```bash
pnpm install
```

Esto descargará todas las librerías necesarias (puede tomar 2-3 minutos).

---

## Paso 7: Aplicar Migraciones de Base de Datos

Ejecuta las migraciones para crear las tablas:

```bash
pnpm db:push
```

O manualmente:
```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

---

## Paso 8: Iniciar el Servidor de Desarrollo

```bash
pnpm dev
```

**Verás algo como:**
```
[OAuth] Initialized with baseURL: https://api.manus.im
Server running on http://localhost:3000/
```

---

## Paso 9: Acceder a la Aplicación

Abre tu navegador y ve a:
```
http://localhost:3000
```

¡Deberías ver el Dashboard del Catálogo OTIC!

---

## Primeros Pasos en la Aplicación

### 1. **Crear tu primer registro**
- Ve a "Sistemas de Negocio"
- Haz clic en "Nuevo registro"
- Completa los campos (Nombre, Descripción, Responsable)
- Haz clic en "Crear"

### 2. **Ver la auditoría**
- Ve a "Auditoría"
- Verás el registro de tu creación

### 3. **Gestionar usuarios** (Solo Admin)
- Ve a "Usuarios"
- Aquí puedes ver y editar usuarios

---

## Comandos Útiles

```bash
# Iniciar servidor de desarrollo
pnpm dev

# Compilar para producción
pnpm build

# Ejecutar tests
pnpm test

# Verificar tipos TypeScript
pnpm check

# Formatear código
pnpm format

# Generar migraciones de BD
pnpm drizzle-kit generate

# Ver migraciones pendientes
pnpm drizzle-kit migrate
```

---

## Solución de Problemas

### Error: "Cannot find module 'pnpm'"
**Solución:** Instala pnpm globalmente:
```bash
npm install -g pnpm
```

### Error: "ECONNREFUSED" en la base de datos
**Solución:** Verifica que:
1. MySQL está corriendo (busca "MySQL" en servicios de Windows)
2. La contraseña en `.env.local` es correcta
3. El puerto 3306 está disponible

### Error: "Port 3000 is already in use"
**Solución:** Cambia el puerto en `server/_core/index.ts` o cierra la aplicación que usa el puerto 3000

### La aplicación se carga pero no muestra datos
**Solución:** 
1. Abre la consola del navegador (F12)
2. Verifica si hay errores
3. Revisa los logs en la terminal de VS Code

---

## Estructura del Proyecto

```
otic-inventory/
├── client/              # Frontend React
│   └── src/
│       ├── pages/       # Páginas de módulos
│       ├── components/  # Componentes reutilizables
│       └── App.tsx      # Enrutador principal
├── server/              # Backend Express + tRPC
│   ├── routers.ts       # API endpoints
│   └── db.ts            # Funciones de base de datos
├── drizzle/             # Esquema de BD
│   └── schema.ts        # Definición de tablas
├── .env.local           # Variables de entorno (NO COMPARTIR)
└── package.json         # Dependencias
```

---

## Desarrollo

### Agregar un nuevo módulo

1. **Crear tabla en `drizzle/schema.ts`**
2. **Generar migración:**
   ```bash
   pnpm drizzle-kit generate
   ```
3. **Aplicar migración:**
   ```bash
   pnpm drizzle-kit migrate
   ```
4. **Crear API en `server/routers.ts`**
5. **Crear página en `client/src/pages/`**
6. **Agregar ruta en `client/src/App.tsx`**

### Modificar control de acceso

Edita `server/routers.ts` y cambia los roles permitidos en cada procedimiento:
```typescript
// Solo Admin y DBA pueden crear
export const negocioSistema = router({
  create: createRoleProtectedProcedure(["admin", "dba"])
    .input(negocioSchema)
    .mutation(async ({ input, ctx }) => {
      // ...
    }),
});
```

---

## Publicación en Producción

Cuando estés listo para publicar:

1. **Build de producción:**
   ```bash
   pnpm build
   ```

2. **Opciones de hosting:**
   - **Vercel**: https://vercel.com (Frontend)
   - **Railway**: https://railway.app (Full stack)
   - **Render**: https://render.com (Full stack)
   - **AWS**: https://aws.amazon.com (Full stack)

3. **Variables de entorno en producción:**
   - Configura las mismas variables en tu plataforma de hosting
   - Usa una base de datos en la nube (no local)
   - Cambia `JWT_SECRET` a un valor seguro

---

## Documentación Adicional

- **Documentación del Sistema**: Lee `DOCUMENTACION.md`
- **Esquema de BD**: Ver `drizzle/schema.ts`
- **API tRPC**: Ver `server/routers.ts`
- **Tests**: Ver `server/*.test.ts`

---

## Soporte

Si encuentras problemas:
1. Revisa los logs en la terminal de VS Code
2. Abre la consola del navegador (F12)
3. Verifica el archivo `.env.local`
4. Consulta la sección "Solución de Problemas" arriba

---

**¡Listo para empezar!** 🚀

Cualquier pregunta, no dudes en preguntar.
