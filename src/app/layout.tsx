import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = "https://ericksonotano.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Erickson Otaño | Data Engineer — Azure Databricks & Lakehouse",
  description:
    "Data Engineer building reliable data pipelines and lakehouse solutions with Azure Databricks, PySpark and SQL. Bilingual ES/EN portfolio with verified credentials and public GitHub case studies.",
  keywords: [
    "Data Engineer",
    "Azure Databricks",
    "Lakehouse",
    "Delta Lake",
    "PySpark",
    "SQL",
    "Apache Airflow",
    "Remote Data Engineer",
    "Portfolio",
    "Erickson Otaño",
  ],
  authors: [{ name: "Erickson Otaño", url: siteUrl }],
  alternates: {
    canonical: "/",
    languages: {
      en: "/?lang=en",
      es: "/?lang=es",
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Erickson Otaño — Data Engineer Portfolio",
    title: "Erickson Otaño | Data Engineer — Azure Databricks & Lakehouse",
    description:
      "Reliable data pipelines and lakehouse solutions with Azure Databricks, PySpark and SQL. Public case studies and verified credentials.",
    locale: "en_US",
    alternateLocale: ["es_DO", "es_ES"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Erickson Otaño | Data Engineer — Azure Databricks & Lakehouse",
    description:
      "Azure Databricks, PySpark and SQL. Public case studies and verified credentials.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#070a12] text-slate-100 min-h-screen selection:bg-cyan-500/20 selection:text-cyan-300`}
      >
        {children}
      </body>
    </html>
  );
}
