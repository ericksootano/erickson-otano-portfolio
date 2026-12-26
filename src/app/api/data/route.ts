import { NextRequest, NextResponse } from "next/server";
import { getProjects, getFeedPosts, getCertifications, getCvUrl } from "@/lib/notion";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lang = (searchParams.get("lang") === "en" ? "en" : "es") as "es" | "en";

  try {
    const [projects, feed, certifications, cvUrl] = await Promise.all([
      getProjects(lang),
      getFeedPosts(lang),
      getCertifications(),
      getCvUrl(lang),
    ]);

    const isNotionConnected = Boolean(
      process.env.NOTION_TOKEN &&
      (process.env.NOTION_DATABASE_ID || process.env.NOTION_FEED_DATABASE_ID)
    );

    return NextResponse.json({
      success: true,
      lang,
      isNotionConnected,
      projects,
      feed,
      certifications,
      cvUrl,
    });
  } catch (error) {
    console.error("Error en API /api/data:", error);
    return NextResponse.json(
      { success: false, error: "Error al cargar datos dinámicos" },
      { status: 500 }
    );
  }
}
