# 📘 Guía de Conexión Automática con Notion CMS

Esta guía te permite alimentar y actualizar tu portafolio directamente desde la aplicación de **Notion** (web o móvil) sin tocar una sola línea de código ni hacer `git push`.

---

## 1. Crear tu Integración de Notion (Token)

1. Ve a [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations).
2. Haz clic en **"+ New integration"** (Nueva integración).
3. Nombre: `Portafolio Erickson`.
4. Espacio de trabajo (Workspace): Selecciona tu espacio de Notion.
5. Permisos: Marca los permisos de lectura de contenido.
6. Copia el **Internal Integration Secret** (empieza con `ntn_...` o `secret_...`).

---

## 2. Crear las Bases de Datos (Tablas) en Notion

Crea 2 o 3 tablas en tu Notion. Para cada tabla, asegúrate de hacer clic en los tres puntos `•••` de la esquina superior derecha de la página en Notion -> **"Connections"** (Conexiones) -> **Añadir "Portafolio Erickson"** para otorgarle acceso.

### 📂 Tabla 1: Proyectos (`NOTION_DATABASE_ID`)

Crea una base de datos con las siguientes columnas exactas:

| Columna | Tipo de Propiedad en Notion | Descripción / Opciones |
| :--- | :--- | :--- |
| **Title** | `Title` | Nombre del proyecto |
| **Subtitle** | `Text` (Rich Text) | Subtítulo descriptivo |
| **Description** | `Text` (Rich Text) | Detalle técnico (puedes usar negritas con `**término**`) |
| **Architecture**| `Text` (Rich Text) | ej. `Medallion Lakehouse`, `Bronze-Silver-Gold` |
| **Category** | `Select` | Opciones: `Enterprise`, `Pipelines`, `Open Source` |
| **Tags** | `Multi-select` | ej. `Azure Databricks`, `PySpark`, `Delta Lake`, `Power BI` |
| **GitHub** | `URL` | Enlace al repositorio de GitHub |
| **Cover_Image** | `Files & media` | Portada o captura del proyecto (opcional) |
| **Featured** | `Checkbox` | Marcar si es destacado |

---

### 📰 Tabla 2: Feed & Progreso (`NOTION_FEED_DATABASE_ID`)

Esta tabla alimenta el **muro social de estudio, metas e hitos**:

| Columna | Tipo de Propiedad en Notion | Descripción / Opciones |
| :--- | :--- | :--- |
| **Title** | `Title` | Título de la actualización |
| **Date** | `Date` | Fecha de la publicación |
| **Type** | `Select` | Opciones: `learning`, `certification`, `milestone`, `goal` |
| **Description** | `Text` (Rich Text) | Mensaje o qué aprendiste |
| **Tags** | `Multi-select` | ej. `Databricks`, `GenieOne`, `Fabric`, `PySpark` |
| **Metric** | `Text` (Rich Text) | ej. `Zero-SQL Direct Access`, `Progreso 85%` |
| **Link** | `URL` | Enlace opcional (Accredible, GitHub o artículo) |
| **Files** | `Files & media` | Foto, diploma o captura adjunta |

---

### 🏆 Tabla 4: Certificaciones & Credenciales (`NOTION_CERTS_DATABASE_ID`)

Si deseas agregar y actualizar certificaciones sin editar código, crea esta tabla:

| Columna | Tipo de Propiedad en Notion | Descripción / Opciones |
| :--- | :--- | :--- |
| **Title** o **Name** | `Title` | Nombre de la certificación (ej. `Databricks Certified Data Engineer Associate`) |
| **Issuer** | `Select` o `Text` | Emisor (ej. `Databricks Academy`, `Microsoft`, `Partner`) |
| **Date** o **IssuedDate** | `Date` o `Text` | Fecha de expedición (ej. `1 Mayo, 2026`) |
| **CredentialID** | `Text` (Rich Text) | ID opcional de la credencial (ej. `6313533BDF33B9AE`) |
| **VerifyUrl** | `URL` | Enlace directo a tu Wallet de Accredible, Microsoft Learn o LinkedIn |
| **BadgeType** | `Select` | Opciones: `databricks`, `azure`, `other` (asigna el color distintivo) |
| **Skills** | `Multi-select` | Habilidades clave (ej. `PySpark`, `Delta Lake`, `Unity Catalog`) |
| **BadgeImage** | `Files & media` | Insignia o diploma adjunto (opcional) |

---

### 📄 Tabla 3: CV Dinámico (Opcional o dentro de Proyectos)

Puedes crear una tabla con:
- **Title**: `CV Erickson Otaño`
- **CV_File**: Columna de tipo `Files & media` donde subes tu PDF.

Cada vez que reemplaces el PDF en Notion, el botón **"Descargar CV"** de la web descargará automáticamente la versión más reciente a través de `/api/cv`.

---

## 3. Configurar tus Variables de Entorno

En la raíz del proyecto, crea un archivo llamado `.env.local` con:

```bash
# Tu Token de Integración de Notion (creado en notion.so/my-integrations)
NOTION_TOKEN=ntn_tu_token_aqui

# IDs de tus bases de datos (se obtienen de la URL de cada base de datos en Notion)
# Ejemplo: notion.so/tu-workspace/[ESTE_CODIGO_DE_32_CARACTERES]?v=...
NOTION_DATABASE_ID=id_de_tabla_proyectos
NOTION_FEED_DATABASE_ID=id_de_tabla_feed
NOTION_CERTS_DATABASE_ID=id_de_tabla_certificaciones
NOTION_CV_DATABASE_ID=id_de_tabla_cv
```

> **Nota de Seguridad:** El archivo `.env.local` ya está en `.gitignore`, por lo que tus credenciales nunca se subirán a GitHub ni se expondrán públicamente. En Vercel, se configuran en **Settings -> Environment Variables**.

---

## 4. Usar Notion Forms (Interfaz tipo formulario, sin tocar tablas)

Para actualizar tu portafolio desde el PC o el móvil sin confundirte con columnas ni filas, usa **Notion Forms** (nativo dentro de cada base de datos en **Portafolio CMS**):

1. Abre una de tus tablas dentro de **Portafolio → Portafolio CMS**.
2. Junto al nombre de la vista actual (ej. `Table`), haz clic en **`+`** → selecciona **`Form`** (Formulario).
3. Elige **solo los campos** que realmente llenas y ordénalos en el formulario:
   - **Feed & Progreso**: `Title` (obligatorio), `Date`, `Type`, `Description`, `Tags`, `Metric`, `Link`, `Files` y opcionales `Title_EN`, `Description_EN`, `Metric_EN`.
   - **Proyectos**: `Title` (obligatorio), `Subtitle`, `Description`, `Architecture`, `Category`, `Tags`, `GitHub`, `Cover_Image`, `Featured` y opcionales `Title_EN`, `Subtitle_EN`, `Description_EN`.
   - **Certificaciones & Credenciales**: `Title` (obligatorio), `Issuer`, `Date`, `IssuedDate`, `CredentialID`, `VerifyUrl`, `BadgeType`, `Skills`, `BadgeImage`.
   - **CV Dinámico**: `Title` y `CV_File` (solo para subir el nuevo PDF).
4. En la esquina superior derecha del formulario, haz clic en **`Share`** (Compartir) → mantén el acceso en **Solo tú / tu workspace** (no lo hagas público si no quieres que terceros envíen filas) → copia el enlace y guárdalo en tus favoritos.
5. Cuando envíes el formulario, Notion crea automáticamente la fila en la base de datos y tu portafolio la muestra al instante (usa `cache: "no-store"`).
