# Sistema de Gestión de Inventario Tecnológico - OTIC

Este proyecto es una aplicación web moderna diseñada para la **Oficina de Tecnologías de la Información y las Comunicaciones (OTIC)** de MinAmbiente. Permite la gestión centralizada, auditoría y monitoreo de la infraestructura tecnológica, incluyendo sistemas de negocio, aplicaciones, servidores y bases de datos.

## 🚀 Características Principales

- **Dashboard Institucional:** Visualización en tiempo real del estado del inventario con métricas clave y actividad reciente.
- **Gestión de Módulos:** CRUD completo para:
  - Sistemas de Negocio.
  - Aplicaciones y Software.
  - Infraestructura de Servidores.
  - Información de Bases de Datos.
  - Red y Balanceo de Carga.
  - Seguridad de Bases de Datos.
- **Auditoría Avanzada:** Registro detallado de cada cambio realizado en el sistema, permitiendo la trazabilidad completa (quién, qué y cuándo).
- **Interfaz de Usuario Moderna:** Basada en el lenguaje visual de MinAmbiente, utilizando React, Tailwind CSS y componentes de Shadcn/ui.
- **Arquitectura Robusta:** Implementado con el stack T3 (Next.js/React, tRPC, Drizzle ORM).

## 🛠️ Tecnologías Utilizadas

- **Frontend:** React 19, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend:** Node.js, Express, tRPC (para APIs seguras y con tipado fuerte).
- **Base de Datos:** MySQL con Drizzle ORM.
- **Autenticación:** Integración con OAuth2.

## 📋 Requisitos Previos

- **Node.js:** Versión 20 o superior.
- **pnpm:** Gestor de paquetes recomendado.
- **MySQL:** Instancia de base de datos activa.

## ⚙️ Configuración e Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd otic-inventory
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Configurar variables de entorno:**
   Renombra el archivo `.env.example` a `.env` y completa la información:
   ```env
   DATABASE_URL=mysql://usuario:password@localhost:3306/catalogo_otic
   JWT_SECRET=tu_secreto_para_cookies
   OAUTH_SERVER_URL=url_del_servidor_oauth
   ```

4. **Preparar la base de datos:**
   Ejecuta las migraciones para crear las tablas necesarias:
   ```bash
   pnpm db:push
   ```

5. **Iniciar en modo desarrollo:**
   ```bash
   pnpm dev
   ```

## 📂 Estructura del Proyecto

- `/client`: Código fuente del frontend (React + Vite).
- `/server`: Lógica del servidor, API tRPC y configuración de DB.
- `/shared`: Tipos y utilidades compartidas entre cliente y servidor.
- `/drizzle`: Esquemas y archivos de migración de la base de datos.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
