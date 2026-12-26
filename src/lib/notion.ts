import {
  PORTFOLIO_DATA,
  Project,
  PROJECTS_LIST_ES,
  PROJECTS_LIST_EN,
  FeedPost,
  FEED_POSTS_ES,
  FEED_POSTS_EN,
  Certification,
} from "@/data/portfolioData";

/**
 * Cliente adaptador de Notion para el portafolio.
 * Permite obtener proyectos, feed de publicaciones y enlace dinámico al CV subido en Notion.
 */

interface NotionPropertyTitle {
  title?: Array<{ plain_text?: string }>;
}

interface NotionPropertyRichText {
  rich_text?: Array<{ plain_text?: string }>;
}

interface NotionPropertySelect {
  select?: { name?: string };
}

interface NotionPropertyMultiSelect {
  multi_select?: Array<{ name: string }>;
}

interface NotionPropertyUrl {
  url?: string;
}

interface NotionPropertyCheckbox {
  checkbox?: boolean;
}

interface NotionPropertyDate {
  date?: { start?: string };
}

interface NotionPropertyFiles {
  files?: Array<{
    name?: string;
    file?: { url?: string };
    external?: { url?: string };
  }>;
}

interface NotionPage {
  id: string;
  cover?: { file?: { url?: string }; external?: { url?: string } };
  properties: {
    Title?: NotionPropertyTitle;
    Title_EN?: NotionPropertyRichText;
    Name?: NotionPropertyTitle;
    Subtitle?: NotionPropertyRichText;
    Subtitle_EN?: NotionPropertyRichText;
    Description?: NotionPropertyRichText;
    Description_EN?: NotionPropertyRichText;
    Architecture?: NotionPropertyRichText;
    Category?: NotionPropertySelect;
    Tags?: NotionPropertyMultiSelect;
    GitHub?: NotionPropertyUrl;
    Featured?: NotionPropertyCheckbox;
    Cover_Image?: NotionPropertyFiles;
    Cover?: NotionPropertyFiles;
    CV_File?: NotionPropertyFiles;
    CV_File_EN?: NotionPropertyFiles;
    Files?: NotionPropertyFiles;
    Date?: NotionPropertyDate;
    IssuedDate?: NotionPropertyRichText;
    Type?: NotionPropertySelect;
    Metric?: NotionPropertyRichText;
    Metric_EN?: NotionPropertyRichText;
    Link?: NotionPropertyUrl;
    Issuer?: NotionPropertySelect & NotionPropertyRichText;
    CredentialID?: NotionPropertyRichText;
    VerifyUrl?: NotionPropertyUrl;
    BadgeType?: NotionPropertySelect;
    Skills?: NotionPropertyMultiSelect;
    BadgeImage?: NotionPropertyFiles;
  };
}

/**
 * Obtiene la URL del CV más reciente subido en Notion según idioma (es | en).
 * Si no está configurado, retorna la ruta local de fallback correspondiente.
 */
export async function getCvUrl(lang: "es" | "en" = "es"): Promise<string> {
  const fallbackUrl =
    lang === "en" ? "/Erickson_Otano_CV_EN.pdf" : PORTFOLIO_DATA.personal.cvUrl;
  const notionToken = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_CV_DATABASE_ID || process.env.NOTION_DATABASE_ID;

  if (!notionToken || !databaseId) {
    return fallbackUrl;
  }

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionToken}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return fallbackUrl;
    }

    const data = (await response.json()) as { results?: NotionPage[] };
    if (!data.results || data.results.length === 0) {
      return fallbackUrl;
    }

    // Buscar una página que contenga un archivo PDF adjunto para el idioma solicitado
    for (const page of data.results) {
      const fileProp =
        lang === "en"
          ? page.properties.CV_File_EN
          : page.properties.CV_File || page.properties.Files;
      if (fileProp?.files && fileProp.files.length > 0) {
        const fileObj = fileProp.files[0];
        const directUrl = fileObj.file?.url || fileObj.external?.url;
        if (directUrl) {
          return directUrl;
        }
      }
    }

    return fallbackUrl;
  } catch (error) {
    console.warn("Error al resolver CV en Notion:", error);
    return fallbackUrl;
  }
}

/**
 * Obtiene los proyectos desde Notion con soporte de imagen de portada.
 */
export async function getProjects(lang: "es" | "en" = "es"): Promise<Project[]> {
  const notionToken = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!notionToken || !databaseId) {
    return lang === "es" ? PROJECTS_LIST_ES : PROJECTS_LIST_EN;
  }

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionToken}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return lang === "es" ? PROJECTS_LIST_ES : PROJECTS_LIST_EN;
    }

    const data = (await response.json()) as { results?: NotionPage[] };
    if (!data.results || data.results.length === 0) {
      return lang === "es" ? PROJECTS_LIST_ES : PROJECTS_LIST_EN;
    }

    const mappedProjects: Project[] = data.results.map((page: NotionPage) => {
      const props = page.properties;
      const titleEs = props.Title?.title?.[0]?.plain_text || "Sin Título";
      const subtitleEs = props.Subtitle?.rich_text?.[0]?.plain_text || "";
      const descriptionEs = props.Description?.rich_text?.[0]?.plain_text || "";

      const title =
        lang === "en" && props.Title_EN?.rich_text?.[0]?.plain_text
          ? props.Title_EN.rich_text[0].plain_text
          : titleEs;
      const subtitle =
        lang === "en" && props.Subtitle_EN?.rich_text?.[0]?.plain_text
          ? props.Subtitle_EN.rich_text[0].plain_text
          : subtitleEs;
      const description =
        lang === "en" && props.Description_EN?.rich_text?.[0]?.plain_text
          ? props.Description_EN.rich_text[0].plain_text
          : descriptionEs;
      const architectureType = props.Architecture?.rich_text?.[0]?.plain_text || "Data Pipeline";
      const rawCategory = props.Category?.select?.name;
      const category: "Enterprise" | "Open Source" | "Pipelines" =
        rawCategory === "Enterprise" || rawCategory === "Open Source" || rawCategory === "Pipelines"
          ? rawCategory
          : "Pipelines";
      const tags = props.Tags?.multi_select?.map((t) => t.name) || [];
      const githubUrl = props.GitHub?.url || undefined;
      const featured = props.Featured?.checkbox ?? false;

      // Extraer imagen de portada de Notion (columna Cover_Image o página cover)
      const coverProp = props.Cover_Image || props.Cover;
      const coverImage =
        coverProp?.files?.[0]?.file?.url ||
        coverProp?.files?.[0]?.external?.url ||
        page.cover?.file?.url ||
        page.cover?.external?.url ||
        undefined;

      return {
        id: page.id,
        title,
        subtitle,
        description,
        architectureType,
        featured,
        category,
        tags,
        githubUrl,
        coverImage,
        impactMetrics: [],
      };
    });

    return mappedProjects;
  } catch (error) {
    console.error("Error conectando con Notion Projects:", error);
    return lang === "es" ? PROJECTS_LIST_ES : PROJECTS_LIST_EN;
  }
}

/**
 * Obtiene las publicaciones del Feed desde Notion o local fallback.
 */
export async function getFeedPosts(lang: "es" | "en" = "es"): Promise<FeedPost[]> {
  const notionToken = process.env.NOTION_TOKEN;
  const feedDbId = process.env.NOTION_FEED_DATABASE_ID;

  if (!notionToken || !feedDbId) {
    return lang === "es" ? FEED_POSTS_ES : FEED_POSTS_EN;
  }

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${feedDbId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionToken}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sorts: [{ property: "Date", direction: "descending" }],
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return lang === "es" ? FEED_POSTS_ES : FEED_POSTS_EN;
    }

    const data = (await response.json()) as { results?: NotionPage[] };
    if (!data.results || data.results.length === 0) {
      return lang === "es" ? FEED_POSTS_ES : FEED_POSTS_EN;
    }

    const posts: FeedPost[] = data.results.map((page: NotionPage) => {
      const props = page.properties;
      const titleEs = props.Title?.title?.[0]?.plain_text || "Actualización de Aprendizaje";
      const contentEs = props.Description?.rich_text?.[0]?.plain_text || "";
      const metricEs = props.Metric?.rich_text?.[0]?.plain_text || undefined;

      const title =
        lang === "en" && props.Title_EN?.rich_text?.[0]?.plain_text
          ? props.Title_EN.rich_text[0].plain_text
          : titleEs;
      const content =
        lang === "en" && props.Description_EN?.rich_text?.[0]?.plain_text
          ? props.Description_EN.rich_text[0].plain_text
          : contentEs;
      const date = props.Date?.date?.start || new Date().toISOString().split("T")[0];
      const rawType = props.Type?.select?.name?.toLowerCase() || "learning";
      const type: "learning" | "milestone" | "certification" | "goal" =
        rawType === "certification" || rawType === "milestone" || rawType === "goal"
          ? rawType
          : "learning";
      const tags = props.Tags?.multi_select?.map((t) => t.name) || [];
      const metric =
        lang === "en" && props.Metric_EN?.rich_text?.[0]?.plain_text
          ? props.Metric_EN.rich_text[0].plain_text
          : metricEs;
      const linkUrl = props.Link?.url || undefined;

      const fileProp = props.Files || props.Cover_Image;
      const imageUrl =
        fileProp?.files?.[0]?.file?.url ||
        fileProp?.files?.[0]?.external?.url ||
        undefined;

      return {
        id: page.id,
        date,
        type,
        title,
        content,
        tags,
        metric,
        linkUrl,
        imageUrl,
      };
    });

    return posts;
  } catch (error) {
    console.error("Error conectando con Notion Feed:", error);
    return lang === "es" ? FEED_POSTS_ES : FEED_POSTS_EN;
  }
}

/**
 * Obtiene las certificaciones y credenciales desde Notion o local fallback.
 */
export async function getCertifications(): Promise<Certification[]> {
  const notionToken = process.env.NOTION_TOKEN;
  const certsDbId = process.env.NOTION_CERTS_DATABASE_ID;

  if (!notionToken || !certsDbId) {
    return PORTFOLIO_DATA.certifications;
  }

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${certsDbId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionToken}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sorts: [{ property: "Date", direction: "descending" }],
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return PORTFOLIO_DATA.certifications;
    }

    const data = (await response.json()) as { results?: NotionPage[] };
    if (!data.results || data.results.length === 0) {
      return PORTFOLIO_DATA.certifications;
    }

    const certs: Certification[] = data.results.map((page: NotionPage) => {
      const props = page.properties;
      const name =
        props.Title?.title?.[0]?.plain_text ||
        props.Name?.title?.[0]?.plain_text ||
        "Certificación Oficial";
      const issuer =
        props.Issuer?.select?.name ||
        props.Issuer?.rich_text?.[0]?.plain_text ||
        "Databricks Academy";
      const issuedDate =
        props.Date?.date?.start ||
        props.IssuedDate?.rich_text?.[0]?.plain_text ||
        "2026";
      const credentialId = props.CredentialID?.rich_text?.[0]?.plain_text || undefined;
      const verifyUrl =
        props.VerifyUrl?.url ||
        props.Link?.url ||
        props.BadgeImage?.files?.[0]?.file?.url ||
        props.BadgeImage?.files?.[0]?.external?.url ||
        (name.includes("Lakeflow Connect")
          ? "/certs/databricks-lakeflow-connect.pdf"
          : PORTFOLIO_DATA.personal.accredibleWalletUrl);
      const rawBadge = props.BadgeType?.select?.name?.toLowerCase();
      const badgeType: "databricks" | "azure" | "other" =
        rawBadge === "databricks" || rawBadge === "azure" ? rawBadge : "other";
      const skills = props.Skills?.multi_select?.map((s) => s.name) || [];
      const badgeImage =
        props.BadgeImage?.files?.[0]?.file?.url ||
        props.BadgeImage?.files?.[0]?.external?.url ||
        undefined;

      return {
        name,
        issuer,
        issuedDate,
        credentialId,
        verifyUrl,
        badgeType,
        skills,
        badgeImageUrl: badgeImage,
      };
    });

    return certs;
  } catch (error) {
    console.error("Error conectando con Notion Certifications:", error);
    return PORTFOLIO_DATA.certifications;
  }
}

