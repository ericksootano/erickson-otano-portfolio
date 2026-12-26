export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  architectureType: string;
  impactMetrics: { label: string; value: string }[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  category: "Enterprise" | "Open Source" | "Pipelines";
  coverImage?: string;
  architectureLayers?: {
    bronze: string;
    silver: string;
    gold: string;
  };
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  technologies: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  verifyUrl: string;
  badgeType: "databricks" | "azure" | "other";
  skills: string[];
  badgeImageUrl?: string;
}

export interface FeedPost {
  id: string;
  date: string;
  type: "learning" | "milestone" | "certification" | "goal";
  title: string;
  content: string;
  tags: string[];
  imageUrl?: string;
  metric?: string;
  linkUrl?: string;
}

export interface TechItem {
  name: string;
  iconName: string;
  category: string;
  level?: string;
}

export const TECH_ITEMS: TechItem[] = [
  // Lakehouse & Big Data
  { name: "Azure Databricks", iconName: "databricks", category: "lakehouse" },
  { name: "Delta Lake", iconName: "deltaLake", category: "lakehouse" },
  { name: "Apache Spark / PySpark", iconName: "spark", category: "lakehouse" },
  { name: "Unity Catalog", iconName: "unityCatalog", category: "lakehouse" },

  // Enterprise & Databases
  { name: "Microsoft SQL Server", iconName: "sqlServer", category: "databases" },
  { name: "PostgreSQL", iconName: "postgres", category: "databases" },
  { name: "SAP ERP", iconName: "sap", category: "databases" },
  { name: "T-SQL / SSIS", iconName: "sqlServer", category: "databases" },

  // DevOps & Cloud
  { name: "Azure DevOps", iconName: "azureDevOps", category: "devops" },
  { name: "GitHub Actions", iconName: "githubActions", category: "devops" },
  { name: "Azure Data Factory", iconName: "dataFactory", category: "devops" },
  { name: "Apache Airflow", iconName: "airflow", category: "devops" },

  // Languages & Processing
  { name: "Python", iconName: "python", category: "languages" },
  { name: "Polars & PyArrow", iconName: "polars", category: "languages" },

  // BI & Semantic Layer
  { name: "Power BI (DAX & Modelado)", iconName: "powerBi", category: "analytics" },
];

export const PORTFOLIO_I18N = {
  es: {
    nav: {
      projects: "Proyectos",
      feed: "Feed",
      stack: "Stack",
      experience: "Experiencia",
      certifications: "Certificaciones",
      downloadCv: "Descargar CV",
    },
    hero: {
      statusBadge: "Modernizando Lakehouses con Azure Databricks & Delta Lake",
      titlePre: "Ingeniería de Datos a escala ",
      titleHighlight: "Lakehouse",
      titlePost: " para entornos corporativos.",
      roleBadge: "Data Engineer | Azure Databricks | Spark | Airflow | Python",
      bioIntro: "Soy",
      bioName: "Erickson Otaño",
      bioBody:
        ", Data Engineer en **AB InBev**. Especializado en integración de datos críticos (**SAP**, **SQL Server**), pipelines de alto rendimiento con **PySpark** y **Polars**, gobernanza con **Unity Catalog**, arquitecturas **Medallion (Bronze/Silver/Gold)** y modelos analíticos en **Power BI**.",
      ctaProjects: "Explorar Casos de Estudio",
      ctaCv: "Descargar CV (PDF)",
      ctaContact: "Copiar Correo",
      ctaCopied: "¡Correo copiado!",
    },
    metrics: [
      { label: "Registros en Lakehouse", value: "+130M", detail: "Pipeline de obsolescencia migrado a Azure Databricks (PySpark/Delta)" },
      { label: "Optimización Runtime", value: ">86%", detail: "Reducción de >15 min a 2 min y Disk Spill de 5.9 GB a 0" },
      { label: "Cuadratura Contable", value: "99.9%", detail: "Conciliación financiera validada entre Lakehouse y SQL Server legado" },
      { label: "Ahorro en Reportes", value: "-91.7%", detail: "Automatización con Python y Power Query de 2 horas a 10 minutos" },
    ],
    timeline: {
      pill: "Resumen de Trayectoria",
      title: "De Analítica de Datos a Lakehouse en Azure Databricks",
      items: [
        { year: "2015–2022", title: "Analista de Datos · EDEESTE", detail: "+1M lecturas y -91.7% tiempo en reportes", kind: "work" as const },
        { year: "2021", title: "Ingeniero de Software", detail: "Grado universitario en UNAPEC", kind: "edu" as const },
        { year: "2024", title: "Data Engineer · AB InBev", detail: "Migración SQL Server/SAP a Lakehouse", kind: "work" as const },
        { year: "2025", title: "Azure DP-900 & Lakeflow", detail: "Fundamentos de datos e ingesta incremental", kind: "cert" as const },
        { year: "2026", title: "Databricks Associate & AZ-900", detail: "+130M registros, >86% runtime y 99.9% cuadratura", kind: "cert" as const },
        { year: "2027", title: "Meta: Databricks Pro & Fabric", detail: "Certificación Professional y analítica unificada", kind: "goal" as const },
      ],
    },
    projectsSection: {
      pill: "Proyectos Seleccionados",
      title: "Casos de Estudio & Data Pipelines",
      filterAll: "Todos",
      viewRepo: "Ver Repositorio",
    },
    feedSection: {
      pill: "Bitácora & Aprendizaje en Vivo",
      title: "Feed de Progreso, Metas y Estudio",
      subtitle:
        "Registro cronológico de lo que estoy estudiando, certificaciones obtenidas, experimentos técnicos y metas de ingeniería de datos.",
      filterAll: "Todas las publicaciones",
      filterLearning: "Estudiando",
      filterMilestone: "Hitos",
      filterCert: "Certificaciones",
      filterGoals: "Metas",
      syncedWithNotion: "Sincronizado en vivo con Notion",
    },
    stackSection: {
      pill: "Arsenal Técnico",
      title: "Ecosistema & Herramientas de Datos",
      categories: {
        lakehouse: "Lakehouse & Big Data",
        databases: "Bases de Datos & SAP",
        devops: "DevOps, CI/CD & Cloud",
        languages: "Procesamiento & Lenguajes",
        analytics: "BI & Modelado Semántico",
      },
    },
    experienceSection: {
      pill: "Trayectoria Profesional",
      title: "Experiencia Laboral",
    },
    certificationsSection: {
      pill: "Credenciales Oficiales",
      title: "Certificaciones Verificadas",
      subtitle: "Credenciales emitidas por Databricks Academy, Microsoft y Partners Oficiales.",
      walletBtn: "Ver Wallet Oficial en Accredible",
      verifyBtn: "Verificar Credencial",
    },
    footer: {
      tagline: "Data Engineer • Azure Databricks • AB InBev • Santo Domingo, RD",
      rights: "Todos los derechos reservados.",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      feed: "Feed",
      stack: "Stack",
      experience: "Experience",
      certifications: "Certifications",
      downloadCv: "Download CV",
    },
    hero: {
      statusBadge: "Modernizing Lakehouses with Azure Databricks & Delta Lake",
      titlePre: "Enterprise-Grade Data Engineering at ",
      titleHighlight: "Lakehouse",
      titlePost: " Scale.",
      roleBadge: "Data Engineer | Azure Databricks | Spark | Airflow | Python",
      bioIntro: "I am",
      bioName: "Erickson Otaño",
      bioBody:
        ", Data Engineer at **AB InBev**. Specialized in mission-critical data integration (**SAP**, **SQL Server**), high-performance pipelines with **PySpark** and **Polars**, governance with **Unity Catalog**, **Medallion (Bronze/Silver/Gold)** architectures, and semantic models in **Power BI**.",
      ctaProjects: "Explore Case Studies",
      ctaCv: "Download CV (PDF)",
      ctaContact: "Copy Email",
      ctaCopied: "Email copied!",
    },
    metrics: [
      { label: "Lakehouse Scale", value: "+130M", detail: "Obsolescence pipeline migrated to Azure Databricks (PySpark/Delta)" },
      { label: "Runtime Optimization", value: ">86%", detail: "Cut execution from >15 min to 2 min & Disk Spill from 5.9 GB to 0" },
      { label: "Financial Reconciliation", value: "99.9%", detail: "Accounting accuracy validated between Lakehouse and legacy SQL Server" },
      { label: "Reporting Time Saved", value: "-91.7%", detail: "Python & Power Query automation slashing updates from 2 h to 10 min" },
    ],
    timeline: {
      pill: "Career Snapshot",
      title: "From Data Analytics to Azure Databricks Lakehouse",
      items: [
        { year: "2015–2022", title: "Data Analyst · EDEESTE", detail: "+1M readings & -91.7% report time", kind: "work" as const },
        { year: "2021", title: "B.Sc. Software Engineering", detail: "Graduated from UNAPEC", kind: "edu" as const },
        { year: "2024", title: "Data Engineer · AB InBev", detail: "SQL Server/SAP to Lakehouse migration", kind: "work" as const },
        { year: "2025", title: "Azure DP-900 & Lakeflow", detail: "Data fundamentals & incremental ingestion", kind: "cert" as const },
        { year: "2026", title: "Databricks Associate & AZ-900", detail: "+130M rows, >86% runtime & 99.9% accuracy", kind: "cert" as const },
        { year: "2027", title: "Goal: Databricks Pro & Fabric", detail: "Professional cert & unified analytics", kind: "goal" as const },
      ],
    },
    projectsSection: {
      pill: "Selected Work",
      title: "Case Studies & Data Pipelines",
      filterAll: "All",
      viewRepo: "View Repository",
    },
    feedSection: {
      pill: "Live Log & Learning Track",
      title: "Learning Progress, Goals & DevLog",
      subtitle:
        "Chronological log of what I am currently studying, earned certifications, technical experiments, and upcoming engineering goals.",
      filterAll: "All posts",
      filterLearning: "Studying",
      filterMilestone: "Milestones",
      filterCert: "Certifications",
      filterGoals: "Goals",
      syncedWithNotion: "Live sync with Notion",
    },
    stackSection: {
      pill: "Technical Arsenal",
      title: "Data Ecosystem & Tooling",
      categories: {
        lakehouse: "Lakehouse & Big Data",
        databases: "Databases & SAP",
        devops: "DevOps, CI/CD & Cloud",
        languages: "Processing & Languages",
        analytics: "BI & Semantic Modeling",
      },
    },
    experienceSection: {
      pill: "Career Trajectory",
      title: "Work Experience",
    },
    certificationsSection: {
      pill: "Official Credentials",
      title: "Verified Certifications",
      subtitle: "Official credentials issued by Databricks Academy, Microsoft, and Certified Partners.",
      walletBtn: "View Official Wallet on Accredible",
      verifyBtn: "Verify Credential",
    },
    footer: {
      tagline: "Data Engineer • Azure Databricks • AB InBev • Santo Domingo, DR",
      rights: "All rights reserved.",
    },
  },
};

export const PROJECTS_LIST_ES: Project[] = [
  {
    id: "global-beer-analytics",
    title: "GlobalBeerAnalytics – High-Performance Data Pipeline",
    subtitle: "Pipeline ETL analítico con Polars y arquitectura Medallion sobre series temporales macroeconómicas",
    description: "Pipeline analítico de alta velocidad desarrollado en Python aprovechando la vectorización de **Polars** y **PyArrow**. Procesa series de tiempo de consumo per cápita de bebidas alcohólicas vs **PIB** y niveles de ingreso para más de **200 países (1960–2020)**, optimizando el tiempo de ejecución en más de un **70%** frente a Pandas tradicional.",
    architectureType: "Bronze-Silver-Gold Vectorized Pipeline",
    featured: true,
    category: "Open Source",
    coverImage: "https://raw.githubusercontent.com/ericksootano/GlobalBeerAnalytics/main/images/etl_medallion_architecture_diagram.svg",
    githubUrl: "https://github.com/ericksootano/GlobalBeerAnalytics",
    impactMetrics: [
      { label: "Serie Temporal", value: "1960 – 2020" },
      { label: "Cobertura", value: "200+ Países" },
      { label: "Engine", value: "Polars + PyArrow" },
    ],
    tags: ["Python", "Polars", "PyArrow", "Plotly", "Medallion Architecture", "Data Cleaning"],
    architectureLayers: {
      bronze: "Ingesta raw multivariable desde fuentes abiertas y datos macroeconómicos",
      silver: "Normalización vectorial, imputación de series temporales y cálculo de correlaciones per cápita",
      gold: "Data marts analíticos listos para visualización interactiva y dashboards de tendencias",
    },
  },
  {
    id: "bikestore-etl-lakehouse",
    title: "BikeStoreETLProject: Lakehouse con PySpark",
    subtitle: "Implementación integral de Medallion Architecture en Databricks Community Edition",
    description: "Pipeline ETL distribuido sobre el dataset relacional de Bike Store. Diseñado con **PySpark** para transformaciones estructuradas en streaming y batch, modelando tablas de dimensiones y hechos con calidad garantizada en cada capa **Delta Lake**.",
    architectureType: "Databricks Delta Lake Pipeline",
    featured: true,
    category: "Pipelines",
    coverImage: "https://raw.githubusercontent.com/ericksootano/BikeStoreETLProject/main/Docs/Arquitectura_Pipeline.png",
    githubUrl: "https://github.com/ericksootano/BikeStoreETLProject",
    impactMetrics: [
      { label: "Framework", value: "PySpark" },
      { label: "Storage", value: "Delta Lake" },
      { label: "Patrón", value: "Star Schema" },
    ],
    tags: ["Databricks", "PySpark", "Delta Lake", "ETL/ELT", "Matplotlib", "Orquestación"],
    architectureLayers: {
      bronze: "Landing raw de transacciones de ventas e inventario",
      silver: "Deduplicación, validación de esquemas y join de dimensiones",
      gold: "Esquema en estrella para análisis de rentabilidad y rendimiento de tiendas",
    },
  },
  {
    id: "brewops-azure-data-platform",
    title: "BrewOps Azure Data Platform",
    subtitle: "Plataforma Lakehouse end-to-end en Azure con ADF, Databricks, Medallion y CI/CD",
    description: "Plataforma de ingeniería de datos end-to-end con **PostgreSQL**, **Azure SQL**, **Azure Data Factory** y **Azure Databricks**. Implementa **cargas incrementales**, auditoría SQL, **arquitectura Medallion**, modelado dimensional y **CI/CD con GitHub Actions**.",
    architectureType: "Azure Lakehouse (ADF + Databricks + Medallion)",
    featured: true,
    category: "Open Source",
    coverImage: "https://raw.githubusercontent.com/ericksootano/brewops-azure-data-platform/main/assets/architecture-diagram.png",
    githubUrl: "https://github.com/ericksootano/brewops-azure-data-platform",
    impactMetrics: [
      { label: "Ingesta", value: "Incremental ADF" },
      { label: "Arquitectura", value: "Medallion" },
      { label: "DevOps", value: "GitHub Actions" },
    ],
    tags: ["Azure Databricks", "Azure Data Factory", "PostgreSQL", "Azure SQL", "Delta Lake", "GitHub Actions"],
  },
  {
    id: "spotify-etl-airflow-docker",
    title: "Spotify ETL Pipeline: Orquestación con Airflow & Docker",
    subtitle: "Pipeline ETL contenerizado y orquestado con Apache Airflow para analítica musical",
    description: "Pipeline ETL automatizado y contenerizado con **Docker** y orquestado mediante **Apache Airflow**. Gestiona la extracción, transformación en **Python** y generación de métricas analíticas de tendencias globales y por país con **DAGs** reproducibles.",
    architectureType: "Orchestrated ETL (Apache Airflow + Docker)",
    featured: true,
    category: "Pipelines",
    coverImage: "https://raw.githubusercontent.com/ericksootano/spotify-etl-airflow-docker/main/assets/Screenshots/Airflow-graph.png",
    githubUrl: "https://github.com/ericksootano/spotify-etl-airflow-docker",
    impactMetrics: [
      { label: "Orquestación", value: "Airflow DAGs" },
      { label: "Entorno", value: "Docker Compose" },
      { label: "Lenguaje", value: "Python ETL" },
    ],
    tags: ["Apache Airflow", "Docker", "Python", "ETL/ELT", "Data Pipelines"],
  },
];

export const PROJECTS_LIST_EN: Project[] = [
  {
    id: "global-beer-analytics",
    title: "GlobalBeerAnalytics – High-Performance Data Pipeline",
    subtitle: "Vectorized ETL pipeline using Polars & Medallion architecture over macroeconomic time-series",
    description: "High-speed analytical pipeline developed in Python leveraging **Polars** vectorization and **PyArrow**. Processes per capita alcohol consumption time series vs. **GDP** and income levels for **200+ countries (1960–2020)**, improving query throughput by over **70%** compared to traditional Pandas.",
    architectureType: "Bronze-Silver-Gold Vectorized Pipeline",
    featured: true,
    category: "Open Source",
    coverImage: "https://raw.githubusercontent.com/ericksootano/GlobalBeerAnalytics/main/images/etl_medallion_architecture_diagram.svg",
    githubUrl: "https://github.com/ericksootano/GlobalBeerAnalytics",
    impactMetrics: [
      { label: "Time Horizon", value: "1960 – 2020" },
      { label: "Coverage", value: "200+ Countries" },
      { label: "Engine", value: "Polars + PyArrow" },
    ],
    tags: ["Python", "Polars", "PyArrow", "Plotly", "Medallion Architecture", "Data Cleaning"],
    architectureLayers: {
      bronze: "Raw multi-source ingestion from open statistical APIs and macroeconomic indices",
      silver: "Vectorized normalization, time-series imputation, and per capita correlation computations",
      gold: "Analytics-ready data marts for interactive dashboards and trend models",
    },
  },
  {
    id: "bikestore-etl-lakehouse",
    title: "BikeStoreETLProject: PySpark Distributed Lakehouse",
    subtitle: "End-to-end Medallion Architecture implementation on Databricks Community Edition",
    description: "Distributed ETL pipeline on the Bike Store relational dataset. Built with **PySpark** for structured transformations in streaming and batch, modeling dimension and fact tables with strict data quality in each **Delta Lake** layer.",
    architectureType: "Databricks Delta Lake Pipeline",
    featured: true,
    category: "Pipelines",
    coverImage: "https://raw.githubusercontent.com/ericksootano/BikeStoreETLProject/main/Docs/Arquitectura_Pipeline.png",
    githubUrl: "https://github.com/ericksootano/BikeStoreETLProject",
    impactMetrics: [
      { label: "Framework", value: "PySpark" },
      { label: "Storage", value: "Delta Lake" },
      { label: "Pattern", value: "Star Schema" },
    ],
    tags: ["Databricks", "PySpark", "Delta Lake", "ETL/ELT", "Matplotlib", "Orchestration"],
    architectureLayers: {
      bronze: "Raw landing for sales transactions and inventory logs",
      silver: "Deduplication, schema validation, and dimension joins",
      gold: "Star schema designed for store revenue and margin analytics",
    },
  },
  {
    id: "brewops-azure-data-platform",
    title: "BrewOps Azure Data Platform",
    subtitle: "End-to-end Azure Lakehouse platform with ADF, Databricks, Medallion & CI/CD",
    description: "End-to-end data engineering platform built with **PostgreSQL**, **Azure SQL**, **Azure Data Factory**, and **Azure Databricks**. Implements **incremental loads**, SQL auditing, **Medallion Architecture**, dimensional modeling, and **CI/CD with GitHub Actions**.",
    architectureType: "Azure Lakehouse (ADF + Databricks + Medallion)",
    featured: true,
    category: "Open Source",
    coverImage: "https://raw.githubusercontent.com/ericksootano/brewops-azure-data-platform/main/assets/architecture-diagram.png",
    githubUrl: "https://github.com/ericksootano/brewops-azure-data-platform",
    impactMetrics: [
      { label: "Ingestion", value: "Incremental ADF" },
      { label: "Architecture", value: "Medallion" },
      { label: "DevOps", value: "GitHub Actions" },
    ],
    tags: ["Azure Databricks", "Azure Data Factory", "PostgreSQL", "Azure SQL", "Delta Lake", "GitHub Actions"],
  },
  {
    id: "spotify-etl-airflow-docker",
    title: "Spotify ETL Pipeline: Apache Airflow & Docker",
    subtitle: "Containerized ETL pipeline orchestrated with Apache Airflow for music streaming analytics",
    description: "Automated, containerized ETL pipeline powered by **Docker** and orchestrated with **Apache Airflow**. Automates ingestion, **Python** transformations, and analytical outputs for global and country-level trends through reproducible **DAGs**.",
    architectureType: "Orchestrated ETL (Apache Airflow + Docker)",
    featured: true,
    category: "Pipelines",
    coverImage: "https://raw.githubusercontent.com/ericksootano/spotify-etl-airflow-docker/main/assets/Screenshots/Airflow-graph.png",
    githubUrl: "https://github.com/ericksootano/spotify-etl-airflow-docker",
    impactMetrics: [
      { label: "Orchestration", value: "Airflow DAGs" },
      { label: "Runtime", value: "Docker Compose" },
      { label: "Engine", value: "Python ETL" },
    ],
    tags: ["Apache Airflow", "Docker", "Python", "ETL/ELT", "Data Pipelines"],
  },
];

export const FEED_POSTS_ES: FeedPost[] = [
  {
    id: "post-1",
    date: "7 Octubre, 2026",
    type: "learning",
    title: "Explorando Databricks Genie One: Consultas en Lenguaje Natural",
    content: "Profundizando en las capacidades de **Databricks Genie One** para autoservicio de datos gobernados por **Unity Catalog**. Probé la integración directa con hojas de cálculo y validé cómo los equipos de negocio pueden obtener tablas curadas sin requerir SQL directo, manteniendo control estricto de accesos.",
    tags: ["Databricks", "GenieOne", "UnityCatalog", "SelfServeBI"],
    metric: "Zero-SQL Direct Access",
  },
  {
    id: "post-2",
    date: "1 Mayo, 2026",
    type: "certification",
    title: "¡Aprobado! Databricks Certified Data Engineer Associate",
    content: "Oficialmente certificado como **Databricks Data Engineer Associate**. Demostrando dominio en orquestación con **Workflows**, transformaciones distribuidas con **PySpark**, arquitectura **Delta Lake** y optimización con Liquid Clustering.",
    tags: ["DatabricksCertified", "DataEngineer", "DeltaLake", "Accredible"],
    metric: "Credencial Oficial Verificada",
    linkUrl: "https://www.credential.net/profile/ericksonotano/wallet",
  },
  {
    id: "post-3",
    date: "22 Enero, 2026",
    type: "milestone",
    title: "Knowledge Badge: AI/BI for Data Analysts (Databricks)",
    content: "Completé la acreditación en **AI/BI en Databricks Academy**. Enfoque en modelado semántico avanzado, dashboards asistidos por inteligencia artificial y gobernanza unificada.",
    tags: ["DatabricksAcademy", "AIBI", "Analytics"],
    metric: "Databricks Academy Badge",
    linkUrl: "https://www.credential.net/profile/ericksonotano/wallet",
  },
  {
    id: "post-4",
    date: "16 Enero, 2026",
    type: "milestone",
    title: "Knowledge Badge: SQL Analytics on Databricks",
    content: "Acreditación obtenida en análisis y optimización de consultas SQL en **Databricks SQL Warehouses** con motor **Photon** y gestión de compute sin servidor.",
    tags: ["DatabricksSQL", "PhotonEngine", "QueryOptimization"],
    metric: "Photon & Serverless SQL",
    linkUrl: "https://www.credential.net/profile/ericksonotano/wallet",
  },
  {
    id: "post-5",
    date: "Meta 2027",
    type: "goal",
    title: "Roadmap 2027: Databricks Data Engineer Professional & Microsoft Fabric",
    content: "Hoja de ruta de especialización para **2027**: profundizando en arquitecturas avanzadas para la certificación **Databricks Certified Data Engineer Professional** y explorando el ecosistema de **Microsoft Fabric** (**OneLake** y analítica unificada) como próximo objetivo estratégico.",
    tags: ["Roadmap2027", "DatabricksProfessional", "MicrosoftFabric", "Lakehouse"],
    metric: "Meta 2027",
  },
];

export const FEED_POSTS_EN: FeedPost[] = [
  {
    id: "post-1",
    date: "October 7, 2026",
    type: "learning",
    title: "Exploring Databricks Genie One: Natural Language Lakehouse Queries",
    content: "Deep diving into **Databricks Genie One** for governed self-service data powered by **Unity Catalog**. Evaluated spreadsheet integration and confirmed how non-technical stakeholders can pull curated business datasets without writing raw SQL, while strictly respecting RBAC policies.",
    tags: ["Databricks", "GenieOne", "UnityCatalog", "SelfServeBI"],
    metric: "Zero-SQL Direct Access",
  },
  {
    id: "post-2",
    date: "May 1, 2026",
    type: "certification",
    title: "Certified! Databricks Certified Data Engineer Associate",
    content: "Officially achieved the **Databricks Data Engineer Associate** certification. Validated production expertise across **Workflows** orchestration, **PySpark** transformations, **Delta Lake** storage internals, and Liquid Clustering optimizations.",
    tags: ["DatabricksCertified", "DataEngineer", "DeltaLake", "Accredible"],
    metric: "Official Verified Credential",
    linkUrl: "https://www.credential.net/profile/ericksonotano/wallet",
  },
  {
    id: "post-3",
    date: "January 22, 2026",
    type: "milestone",
    title: "Knowledge Badge: AI/BI for Data Analysts (Databricks)",
    content: "Successfully earned the **AI/BI credential from Databricks Academy**. Focus on high-performance semantic modeling, AI-assisted dashboards, and unified data governance.",
    tags: ["DatabricksAcademy", "AIBI", "Analytics"],
    metric: "Databricks Academy Badge",
    linkUrl: "https://www.credential.net/profile/ericksonotano/wallet",
  },
  {
    id: "post-4",
    date: "January 16, 2026",
    type: "milestone",
    title: "Knowledge Badge: SQL Analytics on Databricks",
    content: "Earned technical accreditation in query tuning on **Databricks SQL Warehouses** leveraging the vectorized **Photon** engine and serverless compute tiers.",
    tags: ["DatabricksSQL", "PhotonEngine", "QueryOptimization"],
    metric: "Photon & Serverless SQL",
    linkUrl: "https://www.credential.net/profile/ericksonotano/wallet",
  },
  {
    id: "post-5",
    date: "2027 Goal",
    type: "goal",
    title: "2027 Roadmap: Databricks Data Engineer Professional & Microsoft Fabric",
    content: "Strategic learning roadmap for **2027**: advancing toward the **Databricks Certified Data Engineer Professional** certification while exploring **Microsoft Fabric** (**OneLake** and unified analytics) as my next growth milestone.",
    tags: ["Roadmap2027", "DatabricksProfessional", "MicrosoftFabric", "Lakehouse"],
    metric: "2027 Target",
  },
];

export const PORTFOLIO_DATA = {
  personal: {
    name: "Erickson Otaño",
    role: "Data Engineer | Azure Databricks | Spark | Airflow | Python",
    currentCompany: "AB InBev (Cervecería Nacional Dominicana)",
    location: "República Dominicana",
    cvUrl: "/Erickson_Otano_CV.pdf",
    githubUrl: "https://github.com/ericksootano",
    linkedinUrl: "https://www.linkedin.com/in/ericksonotano/",
    accredibleWalletUrl: "https://www.credential.net/profile/ericksonotano/wallet",
    email: "ericksonclaudio89@gmail.com",
  },
  projects: PROJECTS_LIST_ES,
  feed: FEED_POSTS_ES,
  certifications: [
    {
      name: "Databricks Certified Data Engineer Associate",
      issuer: "Databricks Academy",
      issuedDate: "1 Mayo, 2026",
      verifyUrl: "https://www.credential.net/fa4f590e-ec2c-4d58-88ad-93a5bc283c17",
      badgeType: "databricks" as const,
      skills: ["Data Pipelines", "Lakehouse", "Delta Lake", "Spark SQL", "PySpark", "Workflows"],
    },
    {
      name: "Knowledge Badge - AI/BI for Data Analysts",
      issuer: "Databricks Academy",
      issuedDate: "22 Ene 2026",
      verifyUrl: "https://www.credential.net/7f111d35-78bc-445f-a354-3480619ac0e6",
      badgeType: "databricks" as const,
      skills: ["Databricks Genie", "AI/BI Dashboards", "Semantic Models", "Lakehouse Federation"],
    },
    {
      name: "Knowledge Badge - SQL Analytics on Databricks",
      issuer: "Databricks Academy",
      issuedDate: "16 Ene 2026",
      verifyUrl: "https://www.credential.net/3a1c41db-9b62-42a5-b25a-b26b6497cb73",
      badgeType: "databricks" as const,
      skills: ["Databricks SQL", "Photon Engine", "Query Optimization", "Serverless Compute"],
    },
    {
      name: "Data Ingestion with Lakeflow Connect",
      issuer: "Databricks Academy",
      issuedDate: "21 Jun 2025",
      verifyUrl: "/certs/databricks-lakeflow-connect.pdf",
      badgeType: "databricks" as const,
      skills: ["Lakeflow Connect", "Auto Loader", "Incremental Ingestion", "Delta Lake"],
    },
    {
      name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      issuedDate: "Feb 2026",
      credentialId: "6313533BDF33B9AE",
      verifyUrl: "https://learn.microsoft.com/api/credentials/share/es-es/ericksonotano/6313533BDF33B9AE?sharingId",
      badgeType: "azure" as const,
      skills: ["Azure Cloud", "Security & Governance", "Storage Accounts", "Identity & Compliance"],
    },
    {
      name: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
      issuer: "Microsoft",
      issuedDate: "2025 / 2026",
      credentialId: "583F10DEBA82D7B3",
      verifyUrl: "https://learn.microsoft.com/api/credentials/share/en-us/ericksonotano/583F10DEBA82D7B3?sharingId=745DE8D8431EA8DC",
      badgeType: "azure" as const,
      skills: ["Azure Data Services", "Relational & Non-Relational Data", "Data Warehousing", "Analytics Workloads"],
    },
  ],
  experience: {
    es: [
      {
        role: "Ingeniero de Datos (Data Engineer)",
        company: "AB InBev (Cervecería Nacional Dominicana)",
        location: "República Dominicana (Híbrido)",
        period: "Ago. 2024 - Actualidad",
        type: "Jornada Completa",
        highlights: [
          "**Optimización de rendimiento (STAR):** Ante procesos legados de consumo y obsolescencia en **SQL Server** con cuellos de botella sobre **+130 millones de registros**, migré y optimicé los pipelines a **Azure Databricks (PySpark / Delta Lake)** aplicando **Broadcast Hash Joins** y **Early Pruning**, reduciendo el tiempo de ejecución de **>15 min a 2 min (>86%)** y el **Disk Spill de 5.9 GB a 0**.",
          "**Migración integral de procesos críticos (STAR):** Para modernizar el Data Warehouse legado hacia **Databricks Lakehouse**, descompuse múltiples **Stored Procedures**, scripts **ETL (SSIS / Pentaho)** y **tablas de mapping** dentro de un roadmap de **13 procesos críticos**, ejecutando el ciclo completo de diseño, desarrollo, pruebas y certificación.",
          "**Conciliación financiera (STAR):** Para asegurar confianza operativa durante la transición al Lakehouse, diseñé validaciones de reglas de negocio y auditoría contra el sistema legado, alcanzando una **cuadratura contable del 99.9%**.",
          "**Integración empresarial SAP (STAR):** Frente a fuentes fragmentadas en Finanzas, Supply y Producción, desarrollé procesos ETL con **SQL Server**, **T-SQL** y **SSIS** integrando datos críticos de **SAP** (**costos, inventarios, consumos y órdenes operativas**), habilitando reportes consolidados y trazables.",
        ],
        technologies: ["Azure Databricks", "PySpark", "Delta Lake", "Spark SQL", "SQL Server", "T-SQL", "SSIS", "SAP", "Power BI"],
      },
      {
        role: "Analista de Datos",
        company: "Empresa Distribuidora de Electricidad del Este (EDEESTE)",
        location: "Santo Domingo Este, República Dominicana",
        period: "Sept. 2015 - Ene. 2022",
        type: "Jornada Completa",
        highlights: [
          "**Calidad de datos de telemetría (STAR):** Ante inconsistencias y duplicados en lecturas de medidores eléctricos sobre **+1 millón de registros**, estructuré flujos de depuración y validación de integridad, garantizando datos confiables para facturación y control operativo.",
          "**Automatización de reportes (STAR):** Debido a procesos manuales que tardaban **2 horas** por actualización, automaticé la extracción y transformación con **Python** y **Power Query**, reduciendo el tiempo de actualización en un **91.7%** (de **2 horas a 10 minutos**).",
          "**Analítica operativa y telefacturación (STAR):** Para dar visibilidad oportuna a los equipos de operación, desarrollé tableros e indicadores en **Power BI** y **Excel**, colaborando con TI en iniciativas clave de integración y **telefacturación**.",
        ],
        technologies: ["Python", "Power BI", "Power Query", "SQL Server", "Excel", "Telemetría IoT"],
      },
    ],
    en: [
      {
        role: "Data Engineer",
        company: "AB InBev (Cervecería Nacional Dominicana)",
        location: "Dominican Republic (Hybrid)",
        period: "Aug. 2024 - Present",
        type: "Full-Time",
        highlights: [
          "**Performance Optimization (STAR):** Facing bottlenecked legacy **SQL Server** consumption and obsolescence workloads over **+130M records**, migrated and tuned pipelines in **Azure Databricks (PySpark / Delta Lake)** using **Broadcast Hash Joins** and **Early Pruning**, slashing execution time from **>15 min to 2 min (>86%)** and eliminating **Disk Spill from 5.9 GB to 0**.",
          "**End-to-End Legacy Migration (STAR):** To modernize the legacy Data Warehouse into **Databricks Lakehouse**, deconstructed complex **Stored Procedures**, **SSIS / Pentaho** ETL jobs, and **mapping tables** across a **13-process migration roadmap**, owning design, build, testing, and certification.",
          "**Financial Data Reconciliation (STAR):** To guarantee business trust during the Lakehouse migration, engineered business-rule validation and reconciliation checks against legacy outputs, achieving **99.9% accounting accuracy**.",
          "**Enterprise SAP Integration (STAR):** Addressing fragmented Finance, Supply, and Production sources, built **SQL Server**, **T-SQL**, and **SSIS** ETL pipelines integrating core **SAP** data (**costs, inventory, consumption, and operational orders**) into unified analytical reporting.",
        ],
        technologies: ["Azure Databricks", "PySpark", "Delta Lake", "Spark SQL", "SQL Server", "T-SQL", "SSIS", "SAP", "Power BI"],
      },
      {
        role: "Data Analyst",
        company: "Empresa Distribuidora de Electricidad del Este (EDEESTE)",
        location: "Santo Domingo Este, Dominican Republic",
        period: "Sept. 2015 - Jan. 2022",
        type: "Full-Time",
        highlights: [
          "**Telemetry Data Quality (STAR):** Confronted with duplicates and anomalies across **+1M smart-meter telemetry records**, implemented systematic cleansing and validation workflows, ensuring reliable data for billing and operations.",
          "**Reporting Automation (STAR):** To eliminate manual updates taking **2 hours per cycle**, automated data extraction and transformation with **Python** and **Power Query**, cutting refresh time by **91.7%** (from **2 hours down to 10 minutes**).",
          "**Operational Analytics & Telebilling (STAR):** To support real-time operational decisions, built **Power BI** and **Excel** KPI dashboards while partnering with IT on system integration and **automated telebilling** initiatives.",
        ],
        technologies: ["Python", "Power BI", "Power Query", "SQL Server", "Excel", "IoT Telemetry"],
      },
    ],
  },
};
