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

export const metadata: Metadata = {
  title: "Erickson Otaño | Data Engineer — Azure Databricks & Lakehouse",
  description:
    "Portafolio oficial de Erickson Otaño, Data Engineer en AB InBev. Especializado en Azure Databricks, Delta Lake, Unity Catalog, Spark SQL, SAP y arquitecturas Lakehouse a escala.",
  keywords: [
    "Data Engineer",
    "Azure Databricks",
    "Lakehouse",
    "Delta Lake",
    "Unity Catalog",
    "PySpark",
    "AB InBev",
    "SQL Server",
    "Power BI",
    "Portafolio",
  ],
  authors: [{ name: "Erickson Otaño" }],
  openGraph: {
    title: "Erickson Otaño | Data Engineer Portfolio",
    description: "Data Engineering, Lakehouse Modernization & Enterprise Analytics.",
    type: "website",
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
