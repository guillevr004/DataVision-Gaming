# 🎮 DataVision Gaming

### Yellow Matrix Edition — Video Game Market Analytics

DataVision Gaming es una plataforma de análisis y visualización de datos históricos del mercado de videojuegos, desarrollada como proyecto académico individual.

Su objetivo es facilitar la interpretación de grandes volúmenes de información mediante gráficos interactivos, indicadores de rendimiento y herramientas de análisis exploratorio.

## MVP local

Entra con **Explorar demo**. En **Importar datos** elige un CSV o carga el ejemplo. Revisa las primeras diez filas, pasa a **Procesamiento**, ajusta las opciones y pulsa **Aplicar limpieza**. Comprueba las filas finales antes de **Guardar en MySQL**. Cada guardado crea una versión independiente.

En el dashboard, análisis e informes puedes seleccionar versiones por ID y filtrar por año, género y plataforma. Las ventas se expresan en millones de unidades. El ranking agrupa por título entre plataformas. **Descargar CSV** exporta indicadores, filtros, ID y rankings en UTF-8.

## Arquitectura

- `frontend/src` usa React, TypeScript, Tailwind CSS y Vite. El contexto Workspace mantiene archivo, opciones, versión y filtros durante la sesión. Los servicios envían FormData y reciben JSON.
- `backend/app` usa FastAPI y Uvicorn. Los routers delegan importación, limpieza y agregaciones en servicios de pandas. SQLAlchemy y PyMySQL almacenan cada versión en datasets y sus filas en video_game_sales dentro de una transacción.
- Vite reenvía /api a http://127.0.0.1:8000. Para conectar directamente, la variable opcional VITE_API_URL admite http://127.0.0.1:8000. Reinicia Vite al cambiarla. Las variables VITE_ son públicas.

## Instalación en Windows

Usa Python 3.13, Node.js 24, pnpm y MySQL local. Desde un cliente MySQL con permisos de creación ejecuta una vez lo siguiente.

~~~sql
CREATE DATABASE IF NOT EXISTS datavision_gaming CHARACTER SET utf8mb4;
~~~

En PowerShell desde la raíz del repositorio prepara el backend.

~~~powershell
Set-Location backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
~~~

Completa backend/.env con valores locales. Usa una cuenta con acceso a la base y permiso CREATE para inicializar las tablas. Mantén las credenciales fuera del repositorio.

~~~dotenv
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=datavision_gaming
DB_USER=
DB_PASSWORD=
~~~

Inicializa las tablas ausentes e inicia la API desde backend.

~~~powershell
.\.venv\Scripts\python.exe -c "from app.core.database import Base, engine; import app.models; Base.metadata.create_all(engine)"
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
~~~

En una segunda terminal desde la raíz inicia el frontend.

~~~powershell
Set-Location frontend
pnpm install --frozen-lockfile
pnpm run dev
~~~

Abre [la aplicación](http://localhost:8443) o [la documentación de la API](http://127.0.0.1:8000/docs). Si falla la conexión, comprueba /health y /datasets/ en la API y /api/health en Vite. La salud de FastAPI por sí sola no comprueba MySQL.

## Datos y limpieza

Para habilitar el ejemplo coloca [Video Game Sales de Kaggle](https://www.kaggle.com/datasets/gregorut/videogamesales) en backend/data/vgsales.csv. El CSV se mantiene fuera de Git. Usa UTF-8, separador coma y estas columnas.

~~~csv
Rank,Name,Platform,Year,Genre,Publisher,NA_Sales,EU_Sales,JP_Sales,Other_Sales,Global_Sales
~~~

La validación convierte números inválidos en nulos, después se eliminan filas incompletas y duplicados exactos según los interruptores. Al guardar se repiten las mismas operaciones sobre el archivo original. Nombre y plataforma son obligatorios. Solo se almacenan las once columnas indicadas. Con el ejemplo de 16.598 filas y las tres opciones activas quedan 16.291. Si conservas nulos, las sumas omiten valores ausentes y los grupos omiten filas sin la categoría correspondiente.

## Verificación

Con ambos servidores activos, desde la raíz ejecuta las pruebas de integración de solo lectura y la compilación.

~~~powershell
.\backend\.venv\Scripts\python.exe -m unittest discover -s backend/tests -v
Set-Location frontend
node --test tests/export.test.mjs
pnpm exec tsc --noEmit
pnpm run build
~~~

Para comprobar los filtros sobre el ejemplo limpio, selecciona Wii, Sports y 2006. Deben aparecer 4 registros y 84,03 millones en el informe.

## Limitaciones

Uso local y acceso demo sin autenticación. El archivo en memoria se pierde al recargar o salir. Las versiones guardadas permanecen en MySQL. El bloqueo de clics repetidos opera en la sesión, volver a importar permite crear otra versión. El navegador admite hasta 50 MB y la API procesa los datos en memoria. El informe exporta agregados y los diez primeros juegos y editoras. La distribución estática requiere configurar una API o un proxy por separado.

## 👨‍💻 Autor

Guillermo Vergara

GitHub: https://github.com/guillevr004

Proyecto académico desarrollado de manera individual.