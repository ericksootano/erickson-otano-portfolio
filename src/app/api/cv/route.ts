import { NextRequest, NextResponse } from "next/server";
import { getCvUrl } from "@/lib/notion";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lang = searchParams.get("lang") === "en" ? "en" : "es";
  const cvUrl = await getCvUrl(lang);

  if (cvUrl.startsWith("http://") || cvUrl.startsWith("https://")) {
    return NextResponse.redirect(cvUrl);
  }

  const hostUrl = request.nextUrl.origin;
  return NextResponse.redirect(new URL(cvUrl, hostUrl));
}
