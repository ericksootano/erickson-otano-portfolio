import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Erickson Otaño — Data Engineer: Azure Databricks, PySpark and SQL";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background:
            "linear-gradient(135deg, #070a12 0%, #0b1426 52%, #0f1f3a 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          border: "1px solid #1e293b",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 18px",
              borderRadius: "999px",
              background: "rgba(6, 182, 212, 0.14)",
              border: "1px solid rgba(34, 211, 238, 0.35)",
              color: "#67e8f9",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#10b981",
              }}
            />
            <span>Open to Remote · AST / UTC-4 · EN / ES</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#94a3b8",
              fontWeight: 500,
            }}
          >
            ericksonotano.vercel.app
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginTop: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "74px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Erickson Otaño
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "30px",
              fontWeight: 600,
              color: "#38bdf8",
              lineHeight: 1.3,
            }}
          >
            Data Engineer — Azure Databricks · PySpark · SQL
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#cbd5e1",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Reliable data pipelines and lakehouse solutions, focused on data quality, performance and business value.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            width: "100%",
          }}
        >
          {[
            { label: "Azure Databricks", accent: "#fb923c" },
            { label: "PySpark · SQL", accent: "#38bdf8" },
            { label: "Databricks Certified Associate", accent: "#34d399" },
            { label: "Public case studies", accent: "#22d3ee" },
          ].map((chip) => (
            <div
              key={chip.label}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 20px",
                borderRadius: "12px",
                background: "rgba(15, 23, 42, 0.9)",
                border: `1px solid ${chip.accent}55`,
                color: "#f1f5f9",
                fontSize: "19px",
                fontWeight: 600,
              }}
            >
              {chip.label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
