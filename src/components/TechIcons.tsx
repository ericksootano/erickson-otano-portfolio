import React from "react";

interface IconProps {
  className?: string;
}

/** Official Databricks stacked-chevron brand mark (#FF3621) */
export function DatabricksIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308v4.316z"
        fill="#FF3621"
      />
    </svg>
  );
}

/** Official Delta Lake geometric delta mark (#00ADD4 / #003366) */
export function DeltaLakeIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2L2 20.5h20L12 2z" fill="#00ADD4" />
      <path d="M12 2L17.4 15.8L22 20.5L12 2z" fill="#007A99" />
      <path d="M12 8.2L6.5 18.2h11L12 8.2z" fill="#FFFFFF" />
      <path d="M12 12.2L9.2 17.2h5.6L12 12.2z" fill="#003545" />
    </svg>
  );
}

/** Official Apache Spark 4-point spark star (#E25A1C) */
export function SparkIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13.68 0L9.81 8.59L1.02 9.81L7.86 15.05L5.72 24L13.14 18.88L21.98 18.42L16.36 12.39L20.36 4.17L13.68 0ZM14.63 14.37L12.01 16.21L12.79 13.06L10.35 11.17L13.55 10.74L14.95 7.66L16.22 10.79L19.44 11.09L17.01 13.17L17.91 16.31L14.63 14.37Z"
        fill="#E25A1C"
      />
    </svg>
  );
}

/** Official Python Software Foundation dual-snake logo (#3776AB & #FFD43B) */
export function PythonIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11.88 2C6.96 2 7.27 4.14 7.27 4.14L7.28 6.36H12V7.07H5.16S2 6.71 2 11.64c0 4.93 2.76 4.75 2.76 4.75H6.4V14.1s-.08-2.73 2.68-2.73h4.64s2.58.04 2.58-2.52V4.52S16.8 2 11.88 2zm-1.8 1.48a.86.86 0 110 1.72.86.86 0 010-1.72z"
        fill="#3776AB"
      />
      <path
        d="M12.12 22c4.92 0 4.61-2.14 4.61-2.14l-.01-2.22H12v-.71h6.84s3.16.36 3.16-4.57c0-4.93-2.76-4.75-2.76-4.75H17.6v2.29s.08 2.73-2.68 2.73H10.28s-2.58-.04-2.58 2.52v4.33S7.2 22 12.12 22zm1.8-1.48a.86.86 0 110-1.72.86.86 0 010 1.72z"
        fill="#FFD43B"
      />
    </svg>
  );
}

/** Official Microsoft Azure DevOps brand logo (#0078D7) */
export function AzureDevOpsIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 4.55v14.78l-5.5 3.17-8.46-3.09v3.09L3.2 16.22l13.28 1.04V5.22L22 4.55zM16.48 5.22L9.34 1.5v3.2L3.63 6.38 2 8.47v5.75l2.58 1.13V9.11l11.9-3.89z"
        fill="#0078D7"
      />
    </svg>
  );
}

/** Official GitHub Actions brand logo (#2088FF) from Simple Icons */
export function GitHubActionsIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.984 13.836a.5.5 0 0 1-.353-.146l-.745-.743a.5.5 0 1 1 .706-.708l.392.391 1.181-1.18a.5.5 0 0 1 .708.707l-1.535 1.533a.504.504 0 0 1-.354.146zm9.353-.147l1.534-1.532a.5.5 0 0 0-.707-.707l-1.181 1.18-.392-.391a.5.5 0 1 0-.706.708l.746.743a.497.497 0 0 0 .706-.001zM4.527 7.452l2.557-1.585A1 1 0 0 0 7.09 4.17L4.533 2.56A1 1 0 0 0 3 3.406v3.196a1.001 1.001 0 0 0 1.527.85zm2.03-2.436L4 6.602V3.406l2.557 1.61zM24 12.5c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3h-2.08a3.503 3.503 0 0 1-3.46 3 3.502 3.502 0 0 1-3.46-3h-.558c-.972 0-1.85-.399-2.482-1.042V17c0 1.654 1.346 3 3 3h.04c.244-1.693 1.7-3 3.46-3 1.93 0 3.5 1.57 3.5 3.5S13.43 24 11.5 24a3.502 3.502 0 0 1-3.46-3H8c-2.206 0-4-1.794-4-4V9.899A5.008 5.008 0 0 1 0 5c0-2.757 2.243-5 5-5s5 2.243 5 5a5.005 5.005 0 0 1-4.952 4.998A2.482 2.482 0 0 0 7.482 12h.558c.244-1.693 1.7-3 3.46-3a3.502 3.502 0 0 1 3.46 3h2.08a3.503 3.503 0 0 1 3.46-3c1.93 0 3.5 1.57 3.5 3.5zm-15 8c0 1.378 1.122 2.5 2.5 2.5s2.5-1.122 2.5-2.5-1.122-2.5-2.5-2.5S9 19.122 9 20.5zM5 9c2.206 0 4-1.794 4-4S7.206 1 5 1 1 2.794 1 5s1.794 4 4 4zm9 3.5c0-1.378-1.122-2.5-2.5-2.5S9 11.122 9 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm9 0c0-1.378-1.122-2.5-2.5-2.5S18 11.122 18 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm-13 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm2 0a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm12 0c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3.002c-.007.001-.013.005-.021.005l-.506.017h-.017a.5.5 0 0 1-.016-.999l.506-.017c.018-.002.035.006.052.007A3.503 3.503 0 0 1 20.5 17c1.93 0 3.5 1.57 3.5 3.5zm-1 0c0-1.378-1.122-2.5-2.5-2.5S18 19.122 18 20.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5z"
        fill="#2088FF"
      />
    </svg>
  );
}

/** Official Microsoft SQL Server database mark (#CC2927) */
export function SqlServerIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="5.5" rx="8.5" ry="3.2" fill="#E33E38" />
      <path
        d="M3.5 5.5v4.3c0 1.77 3.8 3.2 8.5 3.2s8.5-1.43 8.5-3.2V5.5c0 1.77-3.8 3.2-8.5 3.2S3.5 7.27 3.5 5.5z"
        fill="#CC2927"
      />
      <path
        d="M3.5 10.6v4.3c0 1.77 3.8 3.2 8.5 3.2s8.5-1.43 8.5-3.2v-4.3c0 1.77-3.8 3.2-8.5 3.2s-8.5-1.43-8.5-3.2z"
        fill="#B5201E"
      />
      <path
        d="M3.5 15.7v2.8c0 1.77 3.8 3.2 8.5 3.2s8.5-1.43 8.5-3.2v-2.8c0 1.77-3.8 3.2-8.5 3.2s-8.5-1.43-8.5-3.2z"
        fill="#991B1B"
      />
      <path
        d="M13.2 10.2l-3.4 5h2.6l-.8 3.6 3.6-5.2h-2.6l.6-3.4z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official PostgreSQL Slonik elephant mark (#336791) */
export function PostgresIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M17.128 2.02c-1.57 0-2.96.65-3.92 1.66a7.3 7.3 0 00-2.36-.39c-1.1 0-2.12.24-3.02.66-.93-.97-2.2-1.58-3.6-1.58-2.37 0-3.22 1.88-3.22 3.97 0 2.52 1.07 6.53 3.27 8.46 1.2 1.05 2.54 1.38 3.56 1.38.43 0 .82-.06 1.15-.16.19 1.67.55 3.92 1.75 4.82.77.58 1.94.67 2.88.24.85-.39 1.36-1.2 1.44-2.14.07-.86-.1-1.78-.19-2.55.83.24 1.83.14 2.52-.43.82-.67.92-1.78.92-2.67 0-.55-.07-1.12-.13-1.63 1.72-1.15 2.85-3.44 2.85-5.67 0-2.28-1.43-3.97-3.9-3.97zm-1.15 6.82a.95.95 0 110-1.9.95.95 0 010 1.9zm-8.04-.15a.95.95 0 110-1.9.95.95 0 010 1.9z"
        fill="#336791"
      />
      <path
        d="M12.2 11.4c-.6 0-1.1.48-1.1 1.08v4.8c0 1.15.48 2.15 1.45 2.45.78.24 1.68-.18 1.82-1.02.12-.72-.22-1.3-.82-1.3-.36 0-.55.16-.55.45v-5.38c0-.6-.35-1.08-.8-1.08z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official SAP slanted blue trapezoid badge (#0FAAFF -> #0067B8) */
export function SapIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sap-brand-grad" x1="0" y1="6" x2="0" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0FAAFF" />
          <stop offset="100%" stopColor="#0067B8" />
        </linearGradient>
      </defs>
      <path d="M1 6h22l-11 12H1V6z" fill="url(#sap-brand-grad)" />
      <text
        x="2.6"
        y="14.5"
        fill="#FFFFFF"
        fontSize="7.4"
        fontWeight="900"
        fontFamily="Arial, Helvetica, sans-serif"
        letterSpacing="-0.3"
      >
        SAP
      </text>
    </svg>
  );
}

/** Official Polars geometric mark (#CD792C & #285C77) */
export function PolarsIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="4.2" height="18" rx="1.4" fill="#CD792C" />
      <rect x="7.8" y="3" width="4.2" height="14" rx="1.4" fill="#285C77" />
      <rect x="13.6" y="6" width="4.2" height="15" rx="1.4" fill="#1C3C50" />
      <rect x="19.4" y="9" width="2.8" height="9" rx="1.2" fill="#0075FF" />
    </svg>
  );
}

/** Official Microsoft Power BI 3-bar ascending logo */
export function PowerBiIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="13.5" y="2" width="6.5" height="20" rx="1.5" fill="#E6AD10" />
      <rect x="8.5" y="7" width="6.5" height="15" rx="1.5" fill="#F6D751" />
      <rect x="3.5" y="12" width="6.5" height="10" rx="1.5" fill="#F9E589" />
    </svg>
  );
}

/** Official Apache Airflow 4-blade multicolor pinwheel logo */
export function AirflowIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 12L4.2 4.2C6.4 2.3 9.7 2 12 4.3V12z" fill="#017CEE" />
      <path d="M12 12L19.8 4.2C21.7 6.4 22 9.7 19.7 12H12z" fill="#00ADEE" />
      <path d="M12 12L19.8 19.8C17.6 21.7 14.3 22 12 19.7V12z" fill="#00C7D4" />
      <path d="M12 12L4.2 19.8C2.3 17.6 2 14.3 4.3 12H12z" fill="#E43921" />
      <path d="M12 12L12 4.3C14.3 2 17.6 2.3 19.8 4.2L12 12z" fill="#00A859" opacity="0.85" />
      <circle cx="12" cy="12" r="2.2" fill="#1E293B" stroke="#FFFFFF" strokeWidth="0.9" />
    </svg>
  );
}

/** Official Microsoft Azure Data Factory logo (#0078D4 / #50E6FF) */
export function DataFactoryIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="adf-grad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0078D4" />
          <stop offset="100%" stopColor="#005BA1" />
        </linearGradient>
      </defs>
      <path d="M3 10.5V20.5H21V8.5L15 12.2V8.5L9 12.2V5.5C9 4.4 7.6 3.5 6 3.5S3 4.4 3 5.5v5z" fill="url(#adf-grad)" />
      <ellipse cx="6" cy="5.5" rx="3" ry="1.3" fill="#50E6FF" />
      <rect x="6.5" y="15.2" width="2.4" height="2.4" rx="0.4" fill="#50E6FF" />
      <rect x="10.8" y="15.2" width="2.4" height="2.4" rx="0.4" fill="#50E6FF" />
      <rect x="15.1" y="15.2" width="2.4" height="2.4" rx="0.4" fill="#50E6FF" />
    </svg>
  );
}

/** Official Unity Catalog brand logo (Databricks / LF AI & Data) */
export function UnityCatalogIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <img
      src="/icons/unity-catalog.png"
      alt="Unity Catalog"
      className={`${className} object-contain`}
    />
  );
}
