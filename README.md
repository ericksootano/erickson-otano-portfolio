# Erickson Otaño — Data Engineer Portfolio

Portafolio personal bilingüe (**ES / EN**) de **Erickson Claudio Otaño Sánchez**, Data Engineer especializado en **Azure Databricks**, **PySpark**, **Delta Lake**, **Unity Catalog**, **Apache Airflow** y **Python**.

🔗 **Sitio en vivo:** [https://ericksonotano.vercel.app](https://ericksonotano.vercel.app)

![Portfolio Tech Stack](docs/stack-banner.svg)

## Características

- **Headless CMS en vivo con Notion**: proyectos, feed de progreso/metas, certificaciones y CV dinámico se actualizan directamente desde **Notion** (con **Notion Forms** privados) sin tocar código ni hacer `git push`.
- **100% Bilingüe (ES / EN)**: tanto la interfaz como el contenido proveniente de Notion (`*_EN`).
- **Modo oscuro y claro** con diseño responsive.
- **Proyectos reales de GitHub** con diagramas de arquitectura cargados directamente desde cada repositorio.
- **Credenciales verificables** ordenadas por fecha con enlace directo a Accredible, Microsoft Learn y certificado oficial en PDF.
- **CV público dinámico (`/api/cv`)**: redirige al PDF subido en Notion o al PDF público de respaldo en `public/Erickson_Otano_CV.pdf` (sin teléfono).
- **Despliegue continuo**: cada `git push` a `main` actualiza automáticamente la producción en **Vercel**.

## Stack de la plataforma

- **Frontend / Framework:** Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Lucide Icons
- **CMS:** Notion API + Notion Forms (`src/lib/notion.ts`, `/api/data`, `/api/cv`)
- **CI/CD & Hosting:** GitHub + Vercel

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`. Para conectar tu propio workspace de Notion, sigue la guía en [`NOTION_SETUP_GUIDE.md`](NOTION_SETUP_GUIDE.md).

## Seguridad

Las credenciales (`NOTION_TOKEN`) nunca se incluyen en el repositorio: se leen desde variables de entorno locales (`.env.local`, ignorado por Git) y desde **Vercel Environment Variables** (como `Sensitive / Secret`) en producción.
