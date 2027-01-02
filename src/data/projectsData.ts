import type { Project } from "./portfolioData";

/**
 * Casos de estudio publicos (v1.1).
 * Reglas: solo repositorios propios con datos publicos/abiertos; sin datos ni detalles del empleador.
 * Todo el contenido esta contrastado contra los README, arboles de archivos y notebooks de cada repositorio.
 */

const REPO = "https://github.com/ericksootano";

export const PROJECTS_LIST_ES: Project[] = [
  {
    id: "bikestore-etl-lakehouse",
    order: 1,
    scopeBadge: "Dataset público · Databricks batch",
    title: "BikeStoreETLProject: ETL Medallion en Databricks",
    subtitle: "Pipeline batch con PySpark y Delta Lake sobre un dataset público",
    description:
      "ETL batch en **Databricks** Community Edition sobre el dataset público Bike Store (9 CSV de Kaggle), con capas Bronze, Silver y Gold en Delta Lake procesadas con **PySpark** y **SQL**.",
    sourceNote: "Fuente pública: Bike Store Relacional (Kaggle).",
    architectureType: "Databricks · Delta Lake",
    featured: true,
    category: "Pipelines",
    coverImage: `${REPO}/BikeStoreETLProject/main/Docs/Arquitectura_Pipeline.png`.replace(
      "https://github.com/",
      "https://raw.githubusercontent.com/"
    ),
    imageAlt:
      "Portada original del pipeline BikeStoreETLProject en Databricks",
    coverBg: "dark",
    diagramImage: "/diagrams/bikestore-es.png",
    diagramAlt:
      "Diagrama Medallion de BikeStoreETLProject: dataset CSV de Kaggle hacia Bronze (PySpark), Silver (PySpark, SQL, RDD) y Gold (SQL) en Delta Lake, con gráficos en Databricks",
    githubUrl: `${REPO}/BikeStoreETLProject`,
    caseStudy: {
      problem: "Nueve CSV relacionales sin procesar y sin una vista analítica de ventas por tienda, producto y cliente.",
      decision: "Separar Extract, Transform y Load en notebooks coordinados por un orquestador, con Delta Lake en Bronze y Gold.",
      evidence: "Cuatro notebooks ejecutados (.dbc y HTML), diagrama y documentación del proyecto.",
    },
    details: [
      "Bronze: ingesta de datos crudos con metadatos (fecha de ingesta) en Delta Lake, con PySpark.",
      "Silver: limpieza simulada, enriquecimiento, joins y cargas incrementales con PySpark, SQL y RDD.",
      "Gold: tablas agregadas en SQL (ventas por cliente, categoría, etc.) almacenadas en Delta Lake.",
      "Resultados documentados: ventas por tienda, productos más vendidos y clientes de alto valor, con gráficos en Matplotlib.",
      "Alcance: proyecto de práctica en Databricks Community Edition; sin streaming, CI/CD ni pruebas automatizadas.",
    ],
    impactMetrics: [
      { label: "Procesamiento", value: "PySpark + SQL" },
      { label: "Almacenamiento", value: "Delta Lake" },
      { label: "Fuente", value: "9 CSV (Kaggle)" },
    ],
    evidenceLinks: [
      { label: "Notebooks ejecutados (HTML)", url: `${REPO}/BikeStoreETLProject/tree/main/Notebooks_html` },
      { label: "Documentación (PDF)", url: `${REPO}/BikeStoreETLProject/blob/main/Docs/Doc_Proyecto_final_Bike_Store.pdf` },
    ],
    tags: ["Databricks", "PySpark", "SQL", "Delta Lake", "Medallion"],
  },
  {
    id: "spotify-etl-airflow-docker",
    order: 2,
    scopeBadge: "Dataset público · ETL orquestado",
    title: "Spotify ETL Pipeline: Airflow, Docker y Polars",
    subtitle: "DAG reproducible con Polars, Parquet y pruebas unitarias",
    description:
      "ETL contenerizado con Docker Compose y orquestado por un DAG diario de Airflow. Transforma rankings públicos de Spotify (Kaggle) hacia capas Bronze, Silver y Gold en Parquet con Polars.",
    sourceNote: "Fuente pública: Spotify's Worldwide Daily Song Ranking (Kaggle).",
    architectureType: "Airflow · Docker · Polars",
    featured: true,
    category: "Pipelines",
    coverImage: "/diagrams/spotify-cover.png",
    imageAlt:
      "Portada del proyecto Spotify ETL Pipeline: Apache Airflow, Docker Compose, Python, Polars, Parquet y pytest",
    coverBg: "dark",
    diagramImage: "/diagrams/spotify-es.png",
    diagramAlt:
      "Diagrama del pipeline Spotify ETL: CSV de Kaggle hacia Bronze, Silver y Gold en Parquet con Polars, orquestado por un DAG de Airflow (extract, transform, generate_gold) en Docker Compose",
    githubUrl: `${REPO}/spotify-etl-airflow-docker`,
    caseStudy: {
      problem: "Rankings diarios Top 200 por país que debían transformarse de forma repetible, sin mezclar la lógica con el orquestador.",
      decision: "Módulos Python separados (extract, transform, load) invocados por el DAG, con Polars y Parquet en lugar de CSV.",
      evidence: "DAG extract → transform → generate_gold ejecutado en Airflow (captura), tres tablas Gold y pruebas en tests/.",
    },
    details: [
      "Bronze: CSV de Kaggle tal como viene. Silver: columnas en snake_case, tipos convertidos y región normalizada. Gold: tres tablas en Parquet.",
      "Tablas Gold: canciones más consistentes en el ranking, streams por país y canción, y tendencia global diaria.",
      "Orquestación: DAG spotify_etl_pipeline (@daily) con tres tareas, ejecutado en Docker Compose (webserver, scheduler, init y Postgres de metadatos).",
      "Pruebas unitarias con pytest sobre la transformación y las tablas Gold (tests/).",
      "Alcance: dataset público de Kaggle; la integración con GitHub Actions figura como trabajo en progreso en el README.",
    ],
    impactMetrics: [
      { label: "Orquestación", value: "Airflow + Docker" },
      { label: "Motor y formato", value: "Polars + Parquet" },
      { label: "Calidad", value: "pytest" },
    ],
    evidenceLinks: [
      { label: "Captura del DAG en Airflow", url: `${REPO}/spotify-etl-airflow-docker/blob/main/assets/Screenshots/Airflow-graph.png` },
      { label: "Pruebas unitarias", url: `${REPO}/spotify-etl-airflow-docker/tree/main/tests` },
      { label: "Definición del DAG", url: `${REPO}/spotify-etl-airflow-docker/blob/main/dags/spotify_etl_dag.py` },
    ],
    tags: ["Apache Airflow", "Docker", "Python", "Polars", "Parquet"],
  },
  {
    id: "global-beer-analytics",
    order: 3,
    scopeBadge: "Datos abiertos · Analítica",
    title: "GlobalBeerAnalytics: ETL Medallion con Polars",
    subtitle: "Series 1960–2020 de 200+ países en Parquet, con visualización interactiva",
    description:
      "Proyecto personal de ETL y visualización en Python y Polars que integra datos abiertos del Banco Mundial y Our World in Data (200+ países, 1960–2020) en capas Bronze, Silver y Gold.",
    sourceNote: "Fuentes públicas: World Bank y Our World in Data. Sin relación con datos de mi empleador.",
    architectureType: "Python · Polars · Parquet",
    featured: true,
    category: "Open Source",
    coverImage: `${REPO}/GlobalBeerAnalytics/main/images/etl_medallion_architecture_diagram.svg`.replace(
      "https://github.com/",
      "https://raw.githubusercontent.com/"
    ),
    imageAlt:
      "Diagrama original del proyecto GlobalBeerAnalytics en GitHub",
    coverBg: "light",
    diagramImage: "/diagrams/globalbeer-es.png",
    diagramAlt:
      "Diagrama de GlobalBeerAnalytics: fuentes públicas (API del Banco Mundial, REST Countries, Our World in Data) hacia Bronze, Silver y Gold con Polars en Parquet, y tres visualizaciones interactivas en Plotly",
    githubUrl: `${REPO}/GlobalBeerAnalytics`,
    demoUrl: "https://ericksootano.github.io/GlobalBeerAnalytics/data/gold/plots/pib_vs_consumo.html",
    caseStudy: {
      problem: "Relacionar 60 años de consumo per cápita con PIB y grupos de ingreso a partir de fuentes con formatos distintos.",
      decision: "Normalizar tipos, fechas y consistencia en Silver con Polars y publicar agregados Gold en Parquet con visualización en Plotly.",
      evidence: "Cinco tablas Gold en Parquet en el repositorio, notebook ETL y gráfico interactivo en GitHub Pages.",
    },
    details: [
      "Bronze: tres archivos raw (CSV/JSON) obtenidos de la API del Banco Mundial, REST Countries y Our World in Data, sin cambios.",
      "Silver: tipos normalizados, fechas y formatos validados, consistencia entre columnas (PIB vs consumo) y joins entre tablas con Polars.",
      "Gold: ranking por grupo de ingreso, evolución temporal 1960–2020 y diferencia entre ingresos altos y bajos, en Parquet.",
      "Visualización: tres gráficos interactivos con Plotly Express, publicados en GitHub Pages.",
      "Alcance: análisis exploratorio con fines de práctica; sin orquestación ni pruebas automatizadas.",
    ],
    impactMetrics: [
      { label: "Serie histórica", value: "1960 – 2020" },
      { label: "Cobertura", value: "200+ países" },
      { label: "Salidas Gold", value: "5 tablas Parquet" },
    ],
    evidenceLinks: [
      { label: "Gráfico interactivo", url: "https://ericksootano.github.io/GlobalBeerAnalytics/data/gold/plots/pib_vs_consumo.html" },
      { label: "Datos Gold (Parquet)", url: `${REPO}/GlobalBeerAnalytics/tree/main/data/gold` },
      { label: "Notebook ETL", url: `${REPO}/GlobalBeerAnalytics/blob/main/notebooks/GlobalBeerAnalytics_ETL.ipynb` },
    ],
    tags: ["Python", "Polars", "PyArrow", "Parquet", "Plotly"],
  },
];

export const PROJECTS_LIST_EN: Project[] = [
  {
    id: "bikestore-etl-lakehouse",
    order: 1,
    scopeBadge: "Public dataset · Databricks batch",
    title: "BikeStoreETLProject: Medallion ETL on Databricks",
    subtitle: "Batch pipeline with PySpark and Delta Lake over a public dataset",
    description:
      "Batch ETL on **Databricks** Community Edition over the public Bike Store dataset (9 Kaggle CSV files), with Bronze, Silver and Gold layers in Delta Lake processed with **PySpark** and **SQL**.",
    sourceNote: "Public source: Relational Bike Store dataset (Kaggle).",
    architectureType: "Databricks · Delta Lake",
    featured: true,
    category: "Pipelines",
    coverImage: `${REPO}/BikeStoreETLProject/main/Docs/Arquitectura_Pipeline.png`.replace(
      "https://github.com/",
      "https://raw.githubusercontent.com/"
    ),
    imageAlt:
      "Original BikeStoreETLProject Databricks pipeline cover diagram",
    coverBg: "dark",
    diagramImage: "/diagrams/bikestore-en.png",
    diagramAlt:
      "BikeStoreETLProject Medallion diagram: Kaggle CSV dataset flowing into Bronze (PySpark), Silver (PySpark, SQL, RDD) and Gold (SQL) in Delta Lake, with charts in Databricks",
    githubUrl: `${REPO}/BikeStoreETLProject`,
    caseStudy: {
      problem: "Nine raw relational CSV files with no analytical view of sales by store, product and customer.",
      decision: "Split Extract, Transform and Load into notebooks coordinated by an orchestrator, with Delta Lake in Bronze and Gold.",
      evidence: "Four executed notebooks (.dbc and HTML), architecture diagram and project documentation.",
    },
    details: [
      "Bronze: raw data ingestion with metadata (ingestion date) stored in Delta Lake, using PySpark.",
      "Silver: simulated cleansing, enrichment, joins and incremental loads with PySpark, SQL and RDD.",
      "Gold: aggregated SQL tables (sales by customer, category, etc.) stored in Delta Lake.",
      "Documented results: sales by store, best-selling products and high-value customers, charted with Matplotlib.",
      "Scope: practice project on Databricks Community Edition; no streaming, CI/CD or automated tests.",
    ],
    impactMetrics: [
      { label: "Processing", value: "PySpark + SQL" },
      { label: "Storage", value: "Delta Lake" },
      { label: "Source", value: "9 CSV (Kaggle)" },
    ],
    evidenceLinks: [
      { label: "Executed notebooks (HTML)", url: `${REPO}/BikeStoreETLProject/tree/main/Notebooks_html` },
      { label: "Documentation (PDF)", url: `${REPO}/BikeStoreETLProject/blob/main/Docs/Doc_Proyecto_final_Bike_Store.pdf` },
    ],
    tags: ["Databricks", "PySpark", "SQL", "Delta Lake", "Medallion"],
  },
  {
    id: "spotify-etl-airflow-docker",
    order: 2,
    scopeBadge: "Public dataset · Orchestrated ETL",
    title: "Spotify ETL Pipeline: Airflow, Docker and Polars",
    subtitle: "Reproducible DAG with Polars, Parquet and unit tests",
    description:
      "Containerized ETL on Docker Compose, orchestrated by a daily Airflow DAG. It transforms public Spotify rankings (Kaggle) into Bronze, Silver and Gold Parquet layers with Polars.",
    sourceNote: "Public source: Spotify's Worldwide Daily Song Ranking (Kaggle).",
    architectureType: "Airflow · Docker · Polars",
    featured: true,
    category: "Pipelines",
    coverImage: "/diagrams/spotify-cover.png",
    imageAlt:
      "Spotify ETL Pipeline cover banner: Apache Airflow, Docker Compose, Python, Polars, Parquet and pytest",
    coverBg: "dark",
    diagramImage: "/diagrams/spotify-en.png",
    diagramAlt:
      "Spotify ETL pipeline diagram: Kaggle CSV flowing into Bronze, Silver and Gold Parquet layers with Polars, orchestrated by an Airflow DAG (extract, transform, generate_gold) on Docker Compose",
    githubUrl: `${REPO}/spotify-etl-airflow-docker`,
    caseStudy: {
      problem: "Daily Top 200 rankings per country had to be transformed reproducibly, without coupling the logic to the scheduler.",
      decision: "Separate Python modules (extract, transform, load) called by the DAG, using Polars and Parquet instead of CSV.",
      evidence: "extract → transform → generate_gold DAG run in Airflow (screenshot), three Gold tables and tests in tests/.",
    },
    details: [
      "Bronze: Kaggle CSV as delivered. Silver: snake_case columns, converted types and normalized region. Gold: three Parquet tables.",
      "Gold tables: most consistent songs in the chart, streams by country and song, and daily global trend.",
      "Orchestration: spotify_etl_pipeline DAG (@daily) with three tasks, run on Docker Compose (webserver, scheduler, init and a Postgres metadata DB).",
      "Unit tests with pytest covering the transformation and the Gold tables (tests/).",
      "Scope: public Kaggle dataset; GitHub Actions integration is listed as in progress in the README.",
    ],
    impactMetrics: [
      { label: "Orchestration", value: "Airflow + Docker" },
      { label: "Engine & format", value: "Polars + Parquet" },
      { label: "Quality", value: "pytest" },
    ],
    evidenceLinks: [
      { label: "Airflow DAG screenshot", url: `${REPO}/spotify-etl-airflow-docker/blob/main/assets/Screenshots/Airflow-graph.png` },
      { label: "Unit tests", url: `${REPO}/spotify-etl-airflow-docker/tree/main/tests` },
      { label: "DAG definition", url: `${REPO}/spotify-etl-airflow-docker/blob/main/dags/spotify_etl_dag.py` },
    ],
    tags: ["Apache Airflow", "Docker", "Python", "Polars", "Parquet"],
  },
  {
    id: "global-beer-analytics",
    order: 3,
    scopeBadge: "Open data · Analytics",
    title: "GlobalBeerAnalytics: Medallion ETL with Polars",
    subtitle: "1960–2020 series for 200+ countries in Parquet, with interactive visualization",
    description:
      "Personal ETL and visualization project in Python and Polars that integrates open data from the World Bank and Our World in Data (200+ countries, 1960–2020) into Bronze, Silver and Gold layers.",
    sourceNote: "Public sources: World Bank and Our World in Data. Unrelated to my employer's data.",
    architectureType: "Python · Polars · Parquet",
    featured: true,
    category: "Open Source",
    coverImage: `${REPO}/GlobalBeerAnalytics/main/images/etl_medallion_architecture_diagram.svg`.replace(
      "https://github.com/",
      "https://raw.githubusercontent.com/"
    ),
    imageAlt:
      "Original GlobalBeerAnalytics diagram from GitHub",
    coverBg: "light",
    diagramImage: "/diagrams/globalbeer-en.png",
    diagramAlt:
      "GlobalBeerAnalytics diagram: public sources (World Bank API, REST Countries, Our World in Data) flowing into Bronze, Silver and Gold layers with Polars in Parquet, plus three interactive Plotly visualizations",
    githubUrl: `${REPO}/GlobalBeerAnalytics`,
    demoUrl: "https://ericksootano.github.io/GlobalBeerAnalytics/data/gold/plots/pib_vs_consumo.html",
    caseStudy: {
      problem: "Relate 60 years of per-capita consumption to GDP and income groups from sources with different formats.",
      decision: "Normalize types, dates and consistency in Silver with Polars, and publish Gold aggregates as Parquet with Plotly visuals.",
      evidence: "Five Gold Parquet tables in the repository, an ETL notebook and an interactive chart on GitHub Pages.",
    },
    details: [
      "Bronze: three unchanged raw files (CSV/JSON) from the World Bank API, REST Countries and Our World in Data.",
      "Silver: normalized types, validated dates and formats, column consistency (GDP vs consumption) and table joins with Polars.",
      "Gold: ranking by income group, 1960–2020 time evolution and the gap between high and low income, as Parquet.",
      "Visualization: three interactive Plotly Express charts, published on GitHub Pages.",
      "Scope: exploratory analysis for practice; no orchestration or automated tests.",
    ],
    impactMetrics: [
      { label: "Time horizon", value: "1960 – 2020" },
      { label: "Coverage", value: "200+ countries" },
      { label: "Gold outputs", value: "5 Parquet tables" },
    ],
    evidenceLinks: [
      { label: "Interactive chart", url: "https://ericksootano.github.io/GlobalBeerAnalytics/data/gold/plots/pib_vs_consumo.html" },
      { label: "Gold data (Parquet)", url: `${REPO}/GlobalBeerAnalytics/tree/main/data/gold` },
      { label: "ETL notebook", url: `${REPO}/GlobalBeerAnalytics/blob/main/notebooks/GlobalBeerAnalytics_ETL.ipynb` },
    ],
    tags: ["Python", "Polars", "PyArrow", "Parquet", "Plotly"],
  },
];
