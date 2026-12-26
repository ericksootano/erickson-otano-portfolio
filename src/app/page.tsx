"use client";

import React, { useState, useEffect } from "react";
import {
  Download,
  Mail,
  ExternalLink,
  ChevronRight,
  Workflow,
  ArrowUpRight,
  Boxes,
  Award,
  CheckCircle2,
  Sun,
  Moon,
  Globe,
  Layers,
  Sparkles,
  BookOpen,
  Target,
  Clock,
} from "lucide-react";

import {
  PORTFOLIO_DATA,
  PORTFOLIO_I18N,
  TECH_ITEMS,
  PROJECTS_LIST_ES,
  PROJECTS_LIST_EN,
  FEED_POSTS_ES,
  FEED_POSTS_EN,
  Project,
  FeedPost,
  Certification,
} from "@/data/portfolioData";

import {
  DatabricksIcon,
  DeltaLakeIcon,
  SparkIcon,
  PythonIcon,
  AzureDevOpsIcon,
  GitHubActionsIcon,
  SqlServerIcon,
  PostgresIcon,
  SapIcon,
  PolarsIcon,
  PowerBiIcon,
  AirflowIcon,
  DataFactoryIcon,
  UnityCatalogIcon,
} from "@/components/TechIcons";

// Social inline SVGs
function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.77v8.37H6.46v-8.37M7.85 6.28a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
    </svg>
  );
}

// Visual Keyword Highlighting Formatter
function FormattedText({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          const content = part.slice(2, -2);
          return (
            <span
              key={index}
              className="font-semibold text-cyan-600 dark:text-cyan-300 bg-cyan-100/60 dark:bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-300/40 dark:border-cyan-700/50 mx-0.5 inline-block text-[0.95em]"
            >
              {content}
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}

// Icon mapper for tech stack
function RenderTechIcon({ iconName, className = "w-5 h-5" }: { iconName: string; className?: string }) {
  switch (iconName) {
    case "databricks":
      return <DatabricksIcon className={className} />;
    case "deltaLake":
      return <DeltaLakeIcon className={className} />;
    case "spark":
      return <SparkIcon className={className} />;
    case "unityCatalog":
      return <UnityCatalogIcon className={className} />;
    case "postgres":
      return <PostgresIcon className={className} />;
    case "azureDevOps":
      return <AzureDevOpsIcon className={className} />;
    case "githubActions":
      return <GitHubActionsIcon className={className} />;
    case "sqlServer":
      return <SqlServerIcon className={className} />;
    case "sap":
      return <SapIcon className={className} />;
    case "python":
      return <PythonIcon className={className} />;
    case "polars":
      return <PolarsIcon className={className} />;
    case "powerBi":
      return <PowerBiIcon className={className} />;
    case "airflow":
      return <AirflowIcon className={className} />;
    case "dataFactory":
      return <DataFactoryIcon className={className} />;
    default:
      return <Layers className={className} />;
  }
}

export default function Home() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedFeedType, setSelectedFeedType] = useState<string>("all");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync theme with document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const t = PORTFOLIO_I18N[lang];
  const [projectList, setProjectList] = useState<Project[]>(
    lang === "es" ? PROJECTS_LIST_ES : PROJECTS_LIST_EN
  );
  const [feedList, setFeedList] = useState<FeedPost[]>(
    lang === "es" ? FEED_POSTS_ES : FEED_POSTS_EN
  );
  const [certificationsList, setCertificationsList] = useState<Certification[]>(
    PORTFOLIO_DATA.certifications
  );
  const [isNotionSync, setIsNotionSync] = useState<boolean>(false);

  // Dynamic live sync with Notion CMS
  useEffect(() => {
    // Reset to local base whenever lang changes
    setProjectList(lang === "es" ? PROJECTS_LIST_ES : PROJECTS_LIST_EN);
    setFeedList(lang === "es" ? FEED_POSTS_ES : FEED_POSTS_EN);

    fetch(`/api/data?lang=${lang}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (data.projects && data.projects.length > 0) {
            setProjectList(data.projects);
          }
          if (data.feed && data.feed.length > 0) {
            setFeedList(data.feed);
          }
          if (data.certifications && data.certifications.length > 0) {
            setCertificationsList(data.certifications);
          }
          if (data.isNotionConnected) {
            setIsNotionSync(true);
          }
        }
      })
      .catch((err) => {
        console.warn("Using offline portfolio fallback:", err);
      });
  }, [lang]);

  const filteredFeed =
    selectedFeedType === "all"
      ? feedList
      : feedList.filter((post) => post.type === selectedFeedType);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const toggleLang = () => {
    setLang((prev) => (prev === "es" ? "en" : "es"));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#070a12] text-slate-800 dark:text-slate-100 bg-grid-pattern transition-colors duration-200">
      {/* Decorative ambient gradients */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[400px] bg-gradient-to-tl from-amber-500/5 via-orange-600/5 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-[#070a12]/80 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
          <a href="#" className="flex items-center gap-3 group shrink-0">
            {/* Circular LinkedIn-style navbar avatar */}
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-cyan-500/50 shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform bg-slate-200 dark:bg-slate-800 p-0.5 shrink-0">
              <img
                src="/foto_perfil.jpg"
                alt="Erickson Otaño"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="whitespace-nowrap">
              <span className="font-semibold text-slate-900 dark:text-slate-100 tracking-tight block text-sm sm:text-base leading-tight">
                {PORTFOLIO_DATA.personal.name}
              </span>
              <span className="text-xs text-cyan-600 dark:text-cyan-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>Data Engineer</span>
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium text-slate-600 dark:text-slate-400 shrink-0">
            <a href="#proyectos" className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              {t.nav.projects}
            </a>
            <a href="#feed" className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              {t.nav.feed}
            </a>
            <a href="#stack" className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              {t.nav.stack}
            </a>
            <a href="#experiencia" className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              {t.nav.experience}
            </a>
            <a href="#certificaciones" className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              {t.nav.certifications}
            </a>
          </nav>

          {/* Action buttons (Lang, Theme, CV, Social) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Language Switcher Button */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-all shadow-sm whitespace-nowrap"
              title="Cambiar idioma / Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-500" />
              <span>{lang === "es" ? "EN" : "ES"}</span>
            </button>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-all shadow-sm"
              title="Alternar modo claro / oscuro"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            {/* Social links */}
            <a
              href={PORTFOLIO_DATA.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-lg transition-colors hidden sm:inline-block"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-lg transition-colors hidden sm:inline-block"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            {/* Dynamic CV Button (Notion / Local fallback via /api/cv) */}
            <a
              href="/api/cv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium text-xs shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{t.nav.downloadCv}</span>
              <span className="xl:hidden">CV</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="pt-16 sm:pt-20 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-start gap-6">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/60 text-xs font-mono text-slate-700 dark:text-slate-300 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{t.hero.statusBadge}</span>
          </div>

          {/* Main Hero grid with circular LinkedIn-style avatar */}
          <div className="flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between gap-10 w-full">
            <div className="flex-1 space-y-5">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 max-w-4xl leading-[1.15]">
                {t.hero.titlePre}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-600 dark:from-cyan-400 dark:via-sky-300 dark:to-blue-500">
                  {t.hero.titleHighlight}
                </span>
                {t.hero.titlePost}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
                {t.hero.bioIntro}{" "}
                <strong className="text-slate-900 dark:text-slate-100 font-bold">
                  {t.hero.bioName}
                </strong>
                <FormattedText text={t.hero.bioBody} />
              </p>
            </div>

            {/* Circular LinkedIn-style profile photo with gradient ring */}
            <div className="relative group shrink-0 mx-auto lg:mx-0">
              <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full p-1 bg-gradient-to-tr from-cyan-500 via-sky-400 to-blue-600 shadow-2xl shadow-cyan-500/25 group-hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-[#070a12] bg-slate-200 dark:bg-slate-900">
                  <img
                    src="/foto_perfil.jpg"
                    alt="Erickson Otaño"
                    className="w-full h-full object-cover scale-105"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02]"
            >
              {t.hero.ctaProjects}
              <ChevronRight className="w-4 h-4" />
            </a>
            {/* Dynamic CV link to Notion */}
            <a
              href="/api/cv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 font-semibold text-sm transition-all hover:scale-[1.02] shadow-sm"
            >
              <Download className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              {t.hero.ctaCv}
            </a>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/70 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-800 text-sm font-medium transition-all shadow-sm"
            >
              <Mail className="w-4 h-4 text-slate-500" />
              {copiedEmail ? t.hero.ctaCopied : t.hero.ctaContact}
            </button>
          </div>

          {/* KPI Metrics bar with enhanced visual scanning */}
          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-200 dark:border-slate-800/80">
            {t.metrics.map((kpi, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-400 dark:hover:border-slate-700 transition-all shadow-sm"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 font-mono">
                  {kpi.value}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-200 mt-1">
                  {kpi.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  {kpi.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Compact Career Highlights Timeline */}
          <div className="w-full mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/60">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 font-bold">
                  {t.timeline.pill}
                </span>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
                <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400">
                  {t.timeline.title}
                </span>
              </div>
            </div>

            <div className="relative">
              {/* Horizontal connector line (desktop) */}
              <div
                className="hidden lg:block absolute top-[11px] left-3 right-3 h-px bg-gradient-to-r from-cyan-500/30 via-blue-500/40 to-amber-500/40"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-3">
                {t.timeline.items.map((item, idx) => {
                  const dotClass =
                    item.kind === "goal"
                      ? "bg-amber-400 border-amber-500/60 ring-amber-500/20"
                      : item.kind === "cert"
                      ? "bg-emerald-500 border-emerald-400/70 ring-emerald-500/20"
                      : item.kind === "edu"
                      ? "bg-blue-500 border-blue-400/70 ring-blue-500/20"
                      : "bg-cyan-500 border-cyan-400/70 ring-cyan-500/20";
                  const yearClass =
                    item.kind === "goal"
                      ? "text-amber-600 dark:text-amber-400"
                      : item.kind === "cert"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-cyan-600 dark:text-cyan-400";

                  return (
                    <div key={idx} className="relative flex lg:flex-col items-start gap-3 lg:gap-2 group">
                      {/* Node dot */}
                      <div className="relative z-10 mt-1 lg:mt-1 shrink-0 w-3.5 h-3.5 rounded-full bg-white dark:bg-[#070a12] flex items-center justify-center ring-4 ring-slate-50 dark:ring-[#070a12]">
                        <span
                          className={`w-2.5 h-2.5 rounded-full border ${dotClass} group-hover:scale-125 transition-transform`}
                        />
                      </div>

                      <div className="min-w-0 lg:pt-1">
                        <span className={`block text-[11px] font-mono font-bold ${yearClass}`}>
                          {item.year}
                        </span>
                        <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug mt-0.5">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS & CASE STUDIES (With Cover Image Support) */}
      <section id="proyectos" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mb-2 font-bold">
              <Boxes className="w-4 h-4" /> {t.projectsSection.pill}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              {t.projectsSection.title}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectList.map((project) => (
            <div
              key={project.id}
              className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between group shadow-sm hover:shadow-xl hover:shadow-cyan-500/5 overflow-hidden"
            >
              <div>
                {/* Optional Cover Image Banner */}
                {project.coverImage && (
                  <div className="w-full h-48 rounded-xl overflow-hidden mb-4 border border-slate-200 dark:border-slate-800 relative bg-white dark:bg-slate-950 p-2 flex items-center justify-center">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 border border-slate-200 dark:border-slate-700">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-medium">
                    {project.architectureType}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 mb-3">
                  {project.subtitle}
                </p>

                {/* Formatted description with fast-scanning highlights */}
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                  <FormattedText text={project.description} />
                </p>

                {/* Layer details if available */}
                {project.architectureLayers && (
                  <div className="mb-6 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-amber-600 dark:text-amber-400 font-bold w-12 shrink-0">Bronze:</span>
                      <span className="text-slate-600 dark:text-slate-400">{project.architectureLayers.bronze}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-slate-700 dark:text-slate-300 font-bold w-12 shrink-0">Silver:</span>
                      <span className="text-slate-600 dark:text-slate-400">{project.architectureLayers.silver}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-yellow-600 dark:text-yellow-400 font-bold w-12 shrink-0">Gold:</span>
                      <span className="text-slate-600 dark:text-slate-400">{project.architectureLayers.gold}</span>
                    </div>
                  </div>
                )}

                {/* Impact metrics chips */}
                {project.impactMetrics && project.impactMetrics.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {project.impactMetrics.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60 text-center"
                      >
                        <div className="text-xs font-bold text-cyan-600 dark:text-cyan-300 font-mono truncate">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5 truncate font-medium">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 mb-4">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      {t.projectsSection.viewRepo}
                      <ArrowUpRight className="w-3 h-3 text-slate-400" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEED DE APRENDIZAJE & METAS (DEVLOG / SOCIAL FEED) */}
      <section id="feed" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mb-2 font-bold">
                <Sparkles className="w-4 h-4 text-amber-500" /> {t.feedSection.pill}
                {isNotionSync && (
                  <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 lowercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    notion live
                  </span>
                )}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                {t.feedSection.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
                {t.feedSection.subtitle}
              </p>
            </div>

            {/* Filter pills for feed */}
            <div className="flex flex-wrap items-center gap-2 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
              <button
                onClick={() => setSelectedFeedType("all")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedFeedType === "all"
                    ? "bg-cyan-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {t.feedSection.filterAll}
              </button>
              <button
                onClick={() => setSelectedFeedType("learning")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedFeedType === "learning"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {t.feedSection.filterLearning}
              </button>
              <button
                onClick={() => setSelectedFeedType("certification")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedFeedType === "certification"
                    ? "bg-red-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {t.feedSection.filterCert}
              </button>
              <button
                onClick={() => setSelectedFeedType("goal")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedFeedType === "goal"
                    ? "bg-amber-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {t.feedSection.filterGoals}
              </button>
            </div>
          </div>

          {/* Feed Post Timeline */}
          <div className="space-y-6">
            {filteredFeed.map((post) => (
              <div
                key={post.id}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/40 transition-all shadow-xs"
              >
                {/* Post Author / Header */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-cyan-500/40 bg-slate-300 dark:bg-slate-800 p-0.5 shrink-0">
                      <img
                        src="/foto_perfil.jpg"
                        alt="Erickson Otaño"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        {PORTFOLIO_DATA.personal.name}
                        <span className="text-[11px] font-mono font-normal text-slate-500">
                          • {post.date}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-cyan-500" />
                        <span>Data Engineer Study Log</span>
                      </div>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <div>
                    {post.type === "certification" && (
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> Cert
                      </span>
                    )}
                    {post.type === "learning" && (
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" /> {lang === "es" ? "Estudio" : "Learning"}
                      </span>
                    )}
                    {post.type === "milestone" && (
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {lang === "es" ? "Hito" : "Milestone"}
                      </span>
                    )}
                    {post.type === "goal" && (
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1">
                        <Target className="w-3.5 h-3.5" /> {lang === "es" ? "Meta" : "Goal"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Post Content */}
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {post.title}
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                  <FormattedText text={post.content} />
                </p>

                {/* Optional Attached Image Preview */}
                {post.imageUrl && (
                  <div className="w-full max-h-80 rounded-xl overflow-hidden mb-4 border border-slate-200 dark:border-slate-800 bg-slate-950">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Post Footer (Metric, Tags, Link) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {post.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-mono font-medium text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-slate-900 px-2 py-0.5 rounded border border-cyan-200/50 dark:border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {post.metric && (
                      <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60">
                        {post.metric}
                      </span>
                    )}
                    {post.linkUrl && (
                      <a
                        href={post.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                      >
                        <span>{lang === "es" ? "Ver detalle" : "View details"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t.feedSection.syncedWithNotion}</span>
          </div>
        </div>
      </section>

      {/* TECH STACK WITH OFFICIAL ICONS (Databricks, Fabric, Azure DevOps, etc.) */}
      <section id="stack" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mb-2 font-bold">
            <Sparkles className="w-4 h-4" /> {t.stackSection.pill}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {t.stackSection.title}
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Lakehouse & Big Data */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-slate-200 mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              {t.stackSection.categories.lakehouse}
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {TECH_ITEMS.filter((i) => i.category === "lakehouse").map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-cyan-500/50 transition-colors"
                >
                  <div className="p-1 rounded-md bg-white dark:bg-slate-900 shadow-xs shrink-0">
                    <RenderTechIcon iconName={tech.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* DevOps, CI/CD & Cloud */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-slate-200 mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              {t.stackSection.categories.devops}
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {TECH_ITEMS.filter((i) => i.category === "devops").map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-cyan-500/50 transition-colors"
                >
                  <div className="p-1 rounded-md bg-white dark:bg-slate-900 shadow-xs shrink-0">
                    <RenderTechIcon iconName={tech.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Enterprise & Databases */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-slate-200 mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {t.stackSection.categories.databases}
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {TECH_ITEMS.filter((i) => i.category === "databases").map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-cyan-500/50 transition-colors"
                >
                  <div className="p-1 rounded-md bg-white dark:bg-slate-900 shadow-xs shrink-0">
                    <RenderTechIcon iconName={tech.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* High-Performance Languages */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-slate-200 mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {t.stackSection.categories.languages}
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {TECH_ITEMS.filter((i) => i.category === "languages").map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-cyan-500/50 transition-colors"
                >
                  <div className="p-1 rounded-md bg-white dark:bg-slate-900 shadow-xs shrink-0">
                    <RenderTechIcon iconName={tech.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* BI & Semantic Layer */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm md:col-span-2">
            <h3 className="font-bold text-slate-900 dark:text-slate-200 mb-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              {t.stackSection.categories.analytics}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TECH_ITEMS.filter((i) => i.category === "analytics").map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-cyan-500/50 transition-colors"
                >
                  <div className="p-1 rounded-md bg-white dark:bg-slate-900 shadow-xs shrink-0">
                    <RenderTechIcon iconName={tech.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section id="experiencia" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mb-2 font-bold">
            <Workflow className="w-4 h-4" /> {t.experienceSection.pill}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {t.experienceSection.title}
          </h2>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-4 before:w-0.5 before:bg-slate-300 dark:before:bg-slate-800">
          {PORTFOLIO_DATA.experience[lang].map((exp, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-12 group">
              <div className="absolute left-1.5 sm:left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-950 border-2 border-cyan-500 group-hover:scale-125 transition-transform" />

              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-slate-400 dark:hover:border-slate-700 transition-all shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{exp.role}</h3>
                  <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 w-fit font-semibold">
                    {exp.period}
                  </span>
                </div>

                <div className="text-sm font-semibold text-amber-600 dark:text-amber-400/90 mb-4">
                  {exp.company} • <span className="text-slate-500 dark:text-slate-400 font-normal">{exp.location}</span>
                </div>

                <ul className="space-y-2 mb-5">
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>
                        <FormattedText text={h} />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                  {exp.technologies.map((techItem, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 font-medium"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS BENTO (Enriched with Accredible Wallet) */}
      <section id="certificaciones" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mb-2 font-bold">
              <Award className="w-4 h-4" /> {t.certificationsSection.pill}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              {t.certificationsSection.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t.certificationsSection.subtitle}
            </p>
          </div>

          {/* Button to Accredible Wallet */}
          <a
            href={PORTFOLIO_DATA.personal.accredibleWalletUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-semibold text-xs shadow-md shadow-red-500/20 transition-all hover:scale-[1.02] w-fit"
          >
            <Award className="w-4 h-4" />
            <span>{t.certificationsSection.walletBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsList.map((cert, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                      cert.badgeType === "databricks"
                        ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                        : cert.badgeType === "azure"
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                        : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border border-yellow-500/20"
                    }`}
                  >
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{cert.issuedDate}</span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-2">{cert.name}</h3>
                {cert.credentialId && (
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3">
                    ID: <span className="text-cyan-600 dark:text-cyan-300 font-bold">{cert.credentialId}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 my-4">
                  {cert.skills.map((s, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
                >
                  {t.certificationsSection.verifyBtn}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-4 sm:px-6 border-t border-slate-200 dark:border-slate-800/80 max-w-6xl mx-auto transition-colors">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-bold text-slate-900 dark:text-slate-200">{PORTFOLIO_DATA.personal.name}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.footer.tagline}
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
            <a
              href={PORTFOLIO_DATA.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href={PORTFOLIO_DATA.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href={PORTFOLIO_DATA.personal.accredibleWalletUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500 transition-colors"
            >
              Accredible Wallet
            </a>
            <span>•</span>
            <a
              href="/api/cv"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              {t.nav.downloadCv}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
