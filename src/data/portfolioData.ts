import { PROJECTS_LIST_ES, PROJECTS_LIST_EN } from "./projectsData";

export { PROJECTS_LIST_ES, PROJECTS_LIST_EN };

export interface ProjectEvidenceLink {
  label: string;
  url: string;
}

export interface ProjectCaseStudy {
  problem: string;
  decision: string;
  evidence: string;
}

export interface Project {
  id: string;
  order: number;
  scopeBadge: string;
  sourceNote?: string;
  details?: string[];
  title: string;
  subtitle: string;
  description: string;
  architectureType: string;
  caseStudy?: ProjectCaseStudy;
  impactMetrics: { label: string; value: string }[];
  evidenceLinks?: ProjectEvidenceLink[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  category: "Enterprise" | "Open Source" | "Pipelines";
  coverImage?: string;
  imageAlt?: string;
  coverBg?: "dark" | "light";
  diagramImage?: string;
  diagramAlt?: string;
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
  isoDate?: string;
  kind?: "certification" | "badge";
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
  { name: "Power BI", iconName: "powerBi", category: "analytics" },
];

export const PORTFOLIO_I18N = {
  es: {
    meta: {
      title: "Erickson Otaño | Ingeniero de Datos — Azure Databricks & Lakehouse",
    },
    a11y: {
      skipToMain: "Saltar al contenido principal",
      toggleTheme: "Alternar modo claro / oscuro",
      switchLang: "Cambiar idioma / Switch language",
      primaryNav: "Navegación principal",
      mobileNav: "Navegación móvil",
    },
    nav: {
      projects: "Proyectos",
      feed: "Feed",
      stack: "Stack",
      experience: "Experiencia",
      certifications: "Certificaciones",
      downloadCv: "Descargar CV",
    },
    hero: {
      statusBadge: "Azure Databricks · PySpark · SQL",
      availability: "Santo Domingo (AST / UTC-4) · Open to Remote (EN / ES)",
      titlePre: "Ingeniería de Datos a escala ",
      titleHighlight: "Lakehouse",
      titlePost: " para entornos corporativos.",
      roleBadge: "Data Engineer | Azure Databricks | Spark | Airflow | Python",
      bioIntro: "Soy",
      bioName: "Erickson Otaño",
      bioBody:
        ", Data Engineer en AB InBev. Construyo pipelines de datos confiables y soluciones lakehouse con **Azure Databricks**, **PySpark** y **SQL**, con foco en calidad de datos, rendimiento y valor de negocio.",
      ctaProjects: "Explorar Casos de Estudio",
      ctaCv: "Descargar CV (PDF)",
      ctaContact: "Copiar Correo",
      ctaCopied: "¡Correo copiado!",
    },
    metrics: [
      { label: "Años trabajando con datos", value: "8+", detail: "2 como Data Engineer y más de 6 como Analista de Datos" },
      { label: "Optimización de rendimiento", value: ">86%", detail: "Menos tiempo de ejecución al migrar un pipeline de alto volumen a Databricks" },
      { label: "Conciliación vs. legado", value: "99.9%", detail: "Resultado en pruebas de desarrollo; la validación con analistas sigue en curso" },
      { label: "Automatización de reportes", value: "-91.7%", detail: "Tiempo de actualización, de 2 horas a 10 minutos (rol anterior)" },
    ],
    timeline: {
      pill: "Resumen de Trayectoria",
      title: "De Analítica de Datos a Lakehouse en Azure Databricks",
      goalTag: "Meta / Planeado",
      items: [
        { year: "2015–2022", title: "Analista de Datos · EDEESTE", detail: "Telemetría y automatización de reportes", kind: "work" as const },
        { year: "2021", title: "Ingeniero de Software", detail: "Grado universitario en UNAPEC", kind: "edu" as const },
        { year: "2024", title: "Data Engineer · AB InBev", detail: "Migración de SQL Server a Lakehouse (en curso)", kind: "work" as const },
        { year: "2025", title: "Azure DP-900 & Lakeflow", detail: "Fundamentos de datos e ingesta incremental", kind: "cert" as const },
        { year: "2026", title: "Databricks Associate & AZ-900", detail: "Certificaciones oficiales de Databricks y Microsoft", kind: "cert" as const },
        { year: "2027", title: "Databricks Pro & Fabric", detail: "Objetivos de estudio; aún no obtenidos", kind: "goal" as const },
      ],
    },
    projectsSection: {
      pill: "Casos de Estudio",
      title: "Proyectos Públicos de Ingeniería de Datos",
      subtitle:
        "Proyectos personales con datos públicos, independientes de mi trabajo. Cada caso resume el problema, la decisión técnica y la evidencia verificable.",
      filterAll: "Todos",
      viewRepo: "Ver Repositorio",
      viewCase: "Ver caso completo",
      hideCase: "Ocultar caso",
      details: "Detalles técnicos",
      evidenceLinks: "Evidencia y enlaces",
      diagramTitle: "Diagrama de arquitectura",
      zoom: "Ampliar diagrama",
      zoomCover: "Ampliar imagen",
      closeViewer: "Cerrar visor",
      viewerHint: "Esc para cerrar",
      caseLabels: {
        problem: "Problema",
        decision: "Decisión & Trade-off",
        evidence: "Evidencia",
      },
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
        analytics: "BI (complementario)",
      },
    },
    experienceSection: {
      pill: "Trayectoria Profesional",
      title: "Experiencia Laboral",
    },
    certificationsSection: {
      pill: "Credenciales Oficiales",
      title: "Certificaciones Verificadas",
      subtitle: "Credenciales emitidas por Databricks Academy y Microsoft, separando certificaciones oficiales de badges y cursos.",
      officialGroupTitle: "Certificaciones Oficiales",
      badgesGroupTitle: "Knowledge Badges & Cursos Especializados",
      walletBtn: "Ver Wallet Oficial en Accredible",
      verifyBtn: "Verificar Credencial",
    },
    footer: {
      tagline: "Data Engineer • Azure Databricks • AB InBev • Santo Domingo, RD",
      rights: "Todos los derechos reservados.",
    },
  },
  en: {
    meta: {
      title: "Erickson Otaño | Data Engineer — Azure Databricks & Lakehouse",
    },
    a11y: {
      skipToMain: "Skip to main content",
      toggleTheme: "Toggle light / dark theme",
      switchLang: "Switch language / Cambiar idioma",
      primaryNav: "Primary navigation",
      mobileNav: "Mobile navigation",
    },
    nav: {
      projects: "Projects",
      feed: "Feed",
      stack: "Stack",
      experience: "Experience",
      certifications: "Certifications",
      downloadCv: "Download CV",
    },
    hero: {
      statusBadge: "Azure Databricks · PySpark · SQL",
      availability: "Santo Domingo (AST / UTC-4) · Open to Remote (EN / ES)",
      titlePre: "Enterprise-Grade Data Engineering at ",
      titleHighlight: "Lakehouse",
      titlePost: " Scale.",
      roleBadge: "Data Engineer | Azure Databricks | Spark | Airflow | Python",
      bioIntro: "I am",
      bioName: "Erickson Otaño",
      bioBody:
        ", Data Engineer at AB InBev. I build reliable data pipelines and lakehouse solutions with **Azure Databricks**, **PySpark** and **SQL**, focused on data quality, performance and business value.",
      ctaProjects: "Explore Case Studies",
      ctaCv: "Download CV (PDF)",
      ctaContact: "Copy Email",
      ctaCopied: "Email copied!",
    },
    metrics: [
      { label: "Years working with data", value: "8+", detail: "2 as a Data Engineer and 6+ as a Data Analyst" },
      { label: "Performance optimization", value: ">86%", detail: "Shorter runtime after moving a high-volume pipeline to Databricks" },
      { label: "Reconciliation vs. legacy", value: "99.9%", detail: "Result in development testing; validation with analysts is still ongoing" },
      { label: "Reporting automation", value: "-91.7%", detail: "Refresh time, from 2 hours to 10 minutes (previous role)" },
    ],
    timeline: {
      pill: "Career Snapshot",
      title: "From Data Analytics to Azure Databricks Lakehouse",
      goalTag: "Goal / Planned",
      items: [
        { year: "2015–2022", title: "Data Analyst · EDEESTE", detail: "Telemetry and reporting automation", kind: "work" as const },
        { year: "2021", title: "B.Sc. Software Engineering", detail: "Graduated from UNAPEC", kind: "edu" as const },
        { year: "2024", title: "Data Engineer · AB InBev", detail: "SQL Server to Lakehouse migration (ongoing)", kind: "work" as const },
        { year: "2025", title: "Azure DP-900 & Lakeflow", detail: "Data fundamentals & incremental ingestion", kind: "cert" as const },
        { year: "2026", title: "Databricks Associate & AZ-900", detail: "Official Databricks and Microsoft certifications", kind: "cert" as const },
        { year: "2027", title: "Databricks Pro & Fabric", detail: "Study goals; not yet earned", kind: "goal" as const },
      ],
    },
    projectsSection: {
      pill: "Case Studies",
      title: "Public Data Engineering Projects",
      subtitle:
        "Personal projects on public data, independent of my employer. Each case summarizes the problem, the engineering decision and verifiable evidence.",
      filterAll: "All",
      viewRepo: "View Repository",
      viewCase: "View case study",
      hideCase: "Hide case study",
      details: "Technical details",
      evidenceLinks: "Evidence and links",
      diagramTitle: "Architecture diagram",
      zoom: "Enlarge diagram",
      zoomCover: "Enlarge image",
      closeViewer: "Close viewer",
      viewerHint: "Press Esc to close",
      caseLabels: {
        problem: "Problem",
        decision: "Decision & Trade-off",
        evidence: "Evidence",
      },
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
        analytics: "BI (complementary)",
      },
    },
    experienceSection: {
      pill: "Career Trajectory",
      title: "Work Experience",
    },
    certificationsSection: {
      pill: "Official Credentials",
      title: "Verified Certifications",
      subtitle: "Credentials issued by Databricks Academy and Microsoft, separating official certifications from badges and training.",
      officialGroupTitle: "Official Certifications",
      badgesGroupTitle: "Knowledge Badges & Specialized Training",
      walletBtn: "View Official Wallet on Accredible",
      verifyBtn: "Verify Credential",
    },
    footer: {
      tagline: "Data Engineer • Azure Databricks • AB InBev • Santo Domingo, DR",
      rights: "All rights reserved.",
    },
  },
};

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
      issuedDate: "May 2026",
      isoDate: "2026-05-01",
      kind: "certification" as const,
      verifyUrl: "https://www.credential.net/fa4f590e-ec2c-4d58-88ad-93a5bc283c17",
      badgeType: "databricks" as const,
      skills: ["Data Pipelines", "Lakehouse", "Delta Lake", "Spark SQL", "PySpark", "Workflows"],
    },
    {
      name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      issuedDate: "Feb 2026",
      isoDate: "2026-02-01",
      kind: "certification" as const,
      credentialId: "6313533BDF33B9AE",
      verifyUrl: "https://learn.microsoft.com/api/credentials/share/es-es/ericksonotano/6313533BDF33B9AE?sharingId",
      badgeType: "azure" as const,
      skills: ["Azure Cloud", "Security & Governance", "Storage Accounts", "Identity & Compliance"],
    },
    {
      name: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
      issuer: "Microsoft",
      issuedDate: "Oct 2025",
      isoDate: "2025-10-01",
      kind: "certification" as const,
      credentialId: "583F10DEBA82D7B3",
      verifyUrl: "https://learn.microsoft.com/api/credentials/share/en-us/ericksonotano/583F10DEBA82D7B3?sharingId=745DE8D8431EA8DC",
      badgeType: "azure" as const,
      skills: ["Azure Data Services", "Relational & Non-Relational Data", "Data Warehousing", "Analytics Workloads"],
    },
    {
      name: "Knowledge Badge - AI/BI for Data Analysts",
      issuer: "Databricks Academy",
      issuedDate: "22 Ene 2026",
      isoDate: "2026-01-22",
      kind: "badge" as const,
      verifyUrl: "https://www.credential.net/7f111d35-78bc-445f-a354-3480619ac0e6",
      badgeType: "databricks" as const,
      skills: ["Databricks Genie", "AI/BI Dashboards", "Semantic Models", "Lakehouse Federation"],
    },
    {
      name: "Knowledge Badge - SQL Analytics on Databricks",
      issuer: "Databricks Academy",
      issuedDate: "16 Ene 2026",
      isoDate: "2026-01-16",
      kind: "badge" as const,
      verifyUrl: "https://www.credential.net/3a1c41db-9b62-42a5-b25a-b26b6497cb73",
      badgeType: "databricks" as const,
      skills: ["Databricks SQL", "Photon Engine", "Query Optimization", "Serverless Compute"],
    },
    {
      name: "Data Ingestion with Lakeflow Connect",
      issuer: "Databricks Academy",
      issuedDate: "21 Jun 2025",
      isoDate: "2025-06-21",
      kind: "badge" as const,
      verifyUrl: "/certs/databricks-lakeflow-connect.pdf",
      badgeType: "databricks" as const,
      skills: ["Lakeflow Connect", "Auto Loader", "Incremental Ingestion", "Delta Lake"],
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
          "**Optimización de rendimiento:** Reduje en más de un 86% el tiempo de ejecución de un pipeline de alto volumen al migrarlo de SQL Server a **Azure Databricks** (**PySpark** y Delta Lake), aplicando Broadcast Hash Joins y Early Pruning.",
          "**Migración a Lakehouse (en curso):** Participo en un roadmap de 13 procesos de un Data Warehouse legado (stored procedures, SSIS y Pentaho): inventario de dependencias, rediseño en PySpark y Spark SQL, y pruebas en desarrollo. La validación con analistas y el paso a producción siguen en curso.",
          "**Conciliación frente al legado:** Diseñé validaciones de reglas de negocio y conteos de auditoría contra las salidas del sistema legado; en las pruebas de desarrollo la conciliación alcanzó 99.9%.",
          "**Integración de datos de ERP:** Desarrollé flujos ETL con **SQL**, T-SQL y SSIS para integrar datos de SAP de Finanzas, Supply y Producción en reportes consolidados y trazables.",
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
          "**Calidad de datos de telemetría:** Depuré y validé lecturas de medidores eléctricos (más de 1 millón de registros) para garantizar datos confiables en facturación y control operativo.",
          "**Automatización de reportes:** Automaticé la extracción y transformación con Python y Power Query, reduciendo el tiempo de actualización en un 91.7% (de 2 horas a 10 minutos).",
          "**Analítica operativa:** Desarrollé tableros e indicadores en Power BI y Excel, y colaboré con TI en iniciativas de integración y telefacturación.",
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
          "**Performance optimization:** Cut the runtime of a high-volume pipeline by more than 86% by migrating it from SQL Server to **Azure Databricks** (**PySpark** and Delta Lake), using Broadcast Hash Joins and Early Pruning.",
          "**Lakehouse migration (ongoing):** Working through a 13-process roadmap for a legacy Data Warehouse (stored procedures, SSIS and Pentaho): dependency inventory, redesign in PySpark and Spark SQL, and development testing. Validation with analysts and the move to production are still in progress.",
          "**Reconciliation against the legacy system:** Designed business-rule validations and audit counts against legacy outputs; in development testing the reconciliation reached 99.9%.",
          "**ERP data integration:** Built ETL flows with **SQL**, T-SQL and SSIS to bring SAP data from Finance, Supply and Production into consolidated, traceable reporting.",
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
          "**Telemetry data quality:** Cleansed and validated smart-meter readings (1M+ records) to provide reliable data for billing and operational control.",
          "**Reporting automation:** Automated extraction and transformation with Python and Power Query, cutting refresh time by 91.7% (from 2 hours to 10 minutes).",
          "**Operational analytics:** Built Power BI and Excel dashboards and partnered with IT on integration and telebilling initiatives.",
        ],
        technologies: ["Python", "Power BI", "Power Query", "SQL Server", "Excel", "IoT Telemetry"],
      },
    ],
  },
};
