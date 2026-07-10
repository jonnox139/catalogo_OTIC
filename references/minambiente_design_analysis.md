# Análisis de Diseño - Referencia MinAmbiente

## Paleta de Colores

Basado en el PDF "AuditDashboard_SistemadeMonitoreo.pdf", se identifican los siguientes colores principales:

| Categoría | Color (Hex) | Descripción |
|---|---|---|
| **Primario (Azul)** | `#3B82F6` (aprox.) | Utilizado para botones principales, enlaces activos, iconos de navegación y elementos de énfasis. Es un azul vibrante y profesional. |
| **Secundario (Gris/Azul)** | `#E0E7FF` (aprox.) | Fondos de elementos seleccionados en la navegación, fondos de tarjetas sutiles. |
| **Éxito (Verde)** | `#22C55E` (aprox.) | Indicadores de estado positivo, mensajes de éxito, iconos de "saludable". |
| **Advertencia (Naranja)** | `#F97316` (aprox.) | Indicadores de alerta o advertencia. |
| **Texto Principal** | `#1F2937` (aprox.) | Texto oscuro para títulos y contenido principal. |
| **Texto Secundario** | `#6B7280` (aprox.) | Texto para descripciones, etiquetas y texto menos prominente. |
| **Fondo General** | `#F9FAFB` (aprox.) | Fondo claro de la aplicación. |
| **Bordes/Separadores** | `#E5E7EB` (aprox.) | Líneas divisorias, bordes de tarjetas. |

## Tipografía

La tipografía general parece ser una fuente **sans-serif** limpia y moderna, similar a Inter o Roboto, utilizada para garantizar legibilidad en interfaces de usuario. Se observa una jerarquía clara con diferentes tamaños y pesos para títulos, subtítulos y cuerpo de texto.

## Componentes y Layout

### 1. **Navegación Lateral (Sidebar)**
- Fondo oscuro (`#1F2937` o similar) con texto claro.
- Elementos de menú con iconos y texto.
- Ítem seleccionado con fondo azul claro (`#E0E7FF`) y texto azul oscuro (`#3B82F6`).
- Iconos de navegación en color azul primario o blanco/gris.
- El sidebar es fijo y ocupa una porción significativa del lado izquierdo.

### 2. **Header Superior**
- Fondo blanco o muy claro.
- Logo de la institución a la izquierda.
- Información de usuario o acciones secundarias a la derecha.

### 3. **Dashboard Principal**
- Diseño basado en tarjetas (cards) con bordes sutiles y sombras ligeras.
- Cada tarjeta contiene un título, un valor numérico grande y una descripción.
- Iconos distintivos para cada tipo de métrica o módulo.
- Secciones claramente delimitadas para diferentes tipos de información (ej. "Panel de Auditoría en Tiempo Real", "Alertas de Salud del Sistema").
- Botones con estilo primario (azul) para acciones como "Actualizar" o "Exportar".
- Indicadores de estado (verde para saludable).

### 4. **Tablas**
- Estilo limpio con bordes de celda sutiles.
- Encabezados de tabla claros y legibles.
- Filas alternas con un ligero sombreado o color de fondo para mejorar la legibilidad.

### 5. **Formularios y Controles**
- Campos de entrada con bordes definidos.
- Dropdowns con estilo consistente.
- Checkboxes con acento de color.

## Robustez Visual y Funcional

El diseño transmite una sensación de **robustez y profesionalismo** a través de:
- **Espaciado generoso**: Permite que los elementos respiren y reduce la carga cognitiva.
- **Jerarquía visual clara**: Uso de tamaños de fuente, pesos y colores para guiar la vista del usuario.
- **Consistencia**: Los elementos interactivos y no interactivos mantienen un estilo unificado.
- **Iconografía relevante**: Ayuda a identificar rápidamente las secciones y acciones.
- **Feedback visual**: Estados de éxito/error/advertencia claramente definidos.

El objetivo es replicar esta sensación de **confiabilidad y eficiencia** en el sistema OTIC, utilizando una paleta de colores similar y una estructura de componentes que refleje esta estética institucional.
