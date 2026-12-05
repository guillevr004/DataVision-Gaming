# 🎮 DataVision Gaming

### Yellow Matrix Edition — Video Game Market Analytics

DataVision Gaming es una plataforma de análisis y visualización de datos históricos del mercado de videojuegos, desarrollada como proyecto académico individual.

Su objetivo es facilitar la interpretación de grandes volúmenes de información mediante gráficos interactivos, indicadores de rendimiento y herramientas de análisis exploratorio.

## 🌐 Proyecto desplegado

- Aplicación: https://datavision-gaming.netlify.app
- Repositorio: https://github.com/guillevr004/DataVision-Gaming

## 🚀 Funcionalidades

- Pantalla de inicio de sesión y acceso al modo demostración.
- Dashboard con indicadores de ventas globales.
- Interfaz de importación de datasets.
- Simulación de limpieza y procesamiento de datos.
- Visualización mediante gráficos de líneas, barras y distribución.
- Filtros por año, género y plataforma.
- Ranking histórico de videojuegos.
- Asistente conversacional DataVision AI en modo simulación.
- Historial de informes y simulación de exportación CSV y PDF.
- Sistema de diseño Yellow Matrix Edition.
- Efectos visuales configurables y navegación lateral.

## 🛠️ Tecnologías utilizadas

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- CSS
- pnpm

### Tecnologías previstas para futuras versiones

- Python
- FastAPI
- PostgreSQL
- Pandas
- NumPy
- Scikit-learn
- Integración con servicios de inteligencia artificial.

### Herramientas de desarrollo y despliegue

- Figma Make
- Visual Studio Code
- Git
- GitHub
- Netlify

## 📁 Estructura del proyecto

```text
DataVision-Gaming/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── tsconfig.json
│   └── vite.config.ts
├── .gitattributes
├── .gitignore
└── README.md
```

El frontend utiliza una arquitectura modular que separa los
componentes reutilizables, las pantallas, los datos de
demostración, los tipos y la estructura de navegación.

## ⚙️ Instalación y ejecución

### Requisitos previos

- Node.js 22.12 o superior compatible con Vite 8.
- pnpm.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/guillevr004/DataVision-Gaming.git
```

### 2. Acceder al frontend

```bash
cd DataVision-Gaming/frontend
```

### 3. Instalar las dependencias

```bash
pnpm install
```

### 4. Ejecutar el servidor de desarrollo

```bash
pnpm run dev
```

Abrir en el navegador:

http://localhost:8443

### 5. Verificar TypeScript

```bash
pnpm exec tsc --noEmit
```

### 6. Generar la compilación de producción

```bash
pnpm run build
```

Los archivos compilados se generan en la carpeta `dist`.

## 📊 Dataset de referencia

El proyecto toma como referencia el dataset histórico
Video Game Sales, disponible en Kaggle.

La información de demostración representa aproximadamente
16.598 registros de videojuegos e incluye variables como:

- Nombre del videojuego.
- Plataforma.
- Año de lanzamiento.
- Género.
- Editorial.
- Ventas regionales.
- Ventas globales.

## 🎨 Diseño visual

Yellow Matrix Edition combina una estética tecnológica
con elementos de visualización analítica.

- Color principal: #FFE600.
- Fondo principal: #080808.
- Tipografías: Orbitron, Inter y JetBrains Mono.
- Efectos visuales inspirados en Matrix.
- Componentes reutilizables y consistentes.

## ☁️ Despliegue

El frontend está desplegado en Netlify y conectado al
repositorio de GitHub mediante la rama main.

Configuración:

- Base directory: frontend
- Build command: pnpm run build
- Publish directory: dist
- Production branch: main

Las actualizaciones de la rama principal generan
automáticamente nuevos despliegues.

## 🔒 Seguridad y control de versiones

El proyecto incluye un archivo .gitignore para excluir
dependencias, archivos temporales, variables de entorno
y archivos generados durante la compilación.

## 📌 Estado actual del proyecto

El frontend se encuentra implementado, modularizado,
compilado y desplegado correctamente.

Esta versión académica utiliza datos de demostración.
La autenticación, el procesamiento de datasets, las
respuestas de inteligencia artificial y la exportación
de informes son simulaciones.

El backend, la persistencia de datos y la integración
real de inteligencia artificial se incorporarán en
futuras etapas de desarrollo.

## 👨‍💻 Autor

Guillermo Vergara

GitHub: https://github.com/guillevr004

Proyecto académico desarrollado de manera individual.