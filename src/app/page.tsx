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
  ChevronDown,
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

import DiagramViewer from "@/components/DiagramViewer";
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
  const [openCases, setOpenCases] = useState<Record<string, boolean>>({});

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
  const [langInitialized, setLangInitialized] = useState(false);

  // Detect initial language: ?lang=en|es -> localStorage -> navigator.language
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang")?.toLowerCase();
      if (urlLang === "en" || urlLang === "es") {
        setLang(urlLang);
        setLangInitialized(true);
        return;
      }
      const savedLang = window.localStorage.getItem("portfolio_lang");
      if (savedLang === "en" || savedLang === "es") {
        setLang(savedLang);
        setLangInitialized(true);
        return;
      }
      const browserLang = (navigator.language || "en").toLowerCase();
      setLang(browserLang.startsWith("es") ? "es" : "en");
    } catch {
      // keep default state if browser APIs are unavailable
    } finally {
      setLangInitialized(true);
    }
  }, []);

  // Sync <html lang> and document.title with active language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PORTFOLIO_I18N[lang].meta.title;
  }, [lang]);

  useEffect(() => {
    if (!langInitialized) return;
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
  }, [lang, langInitialized]);

  const filteredFeed =
    selectedFeedType === "all"
      ? feedList
      : feedList.filter((post) => post.type === selectedFeedType);

  const officialCerts = certificationsList.filter((c) => c.kind !== "badge");
  const badgeCerts = certificationsList.filter((c) => c.kind === "badge");

  const formatCertDate = (cert: Certification): string => {
    if (cert.isoDate && /^\d{4}-\d{2}-\d{2}/.test(cert.isoDate)) {
      const [year, month] = cert.isoDate.split("-");
      const monthsEs = [
        "Ene", "Feb", "Mar", "Abr", "May", "Jun",
        "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
      ];
      const monthsEn = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
      ];
      const monthIdx = Number(month) - 1;
      if (monthIdx >= 0 && monthIdx < 12) {
        return `${lang === "es" ? monthsEs[monthIdx] : monthsEn[monthIdx]} ${year}`;
      }
    }
    return cert.issuedDate;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === "es" ? "en" : "es";
      try {
        window.localStorage.setItem("portfolio_lang", next);
        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", next);
          window.history.replaceState({}, "", url.toString());
        }
      } catch {
        // ignore storage/history errors
      }
      return next;
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#070a12] text-slate-800 dark:text-slate-100 bg-grid-pattern transition-colors duration-200">
      {/* Skip to main content link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-600 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        {t.a11y.skipToMain}
      </a>

      {/* Decorative ambient gradients */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[400px] bg-gradient-to-tl from-amber-500/5 via-orange-600/5 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 dark:bg-[#070a12]/85 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
          <a
            href="#"
            className="flex items-center gap-3 group shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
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
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse shrink-0" />
                <span>Data Engineer</span>
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav
            aria-label={t.a11y.primaryNav}
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium text-slate-600 dark:text-slate-400 shrink-0"
          >
            <a
              href="#proyectos"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              {t.nav.projects}
            </a>
            <a
              href="#feed"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              {t.nav.feed}
            </a>
            <a
              href="#stack"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              {t.nav.stack}
            </a>
            <a
              href="#experiencia"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              {t.nav.experience}
            </a>
            <a
              href="#certificaciones"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              {t.nav.certifications}
            </a>
          </nav>

          {/* Action buttons (Lang, Theme, CV, Social) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Language Switcher Button */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-all shadow-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              title={t.a11y.switchLang}
              aria-label={t.a11y.switchLang}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-500" />
              <span>{lang === "es" ? "EN" : "ES"}</span>
            </button>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              title={t.a11y.toggleTheme}
              aria-label={t.a11y.toggleTheme}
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
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-lg transition-colors hidden sm:inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 rounded-lg transition-colors hidden sm:inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            {/* Dynamic CV Button (Notion / Local fallback via /api/cv) */}
            <a
              href={`/api/cv?lang=${lang}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium text-xs shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{t.nav.downloadCv}</span>
              <span className="xl:hidden">CV</span>
            </a>
          </div>
        </div>

        {/* Compact Mobile Quick-Jump Nav Bar */}
        <nav
          aria-label={t.a11y.mobileNav}
          className="lg:hidden border-t border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-[#070a12]/70"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <a
              href="#proyectos"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
            >
              {t.nav.projects}
            </a>
            <a
              href="#experiencia"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
            >
              {t.nav.experience}
            </a>
            <a
              href="#stack"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
            >
              {t.nav.stack}
            </a>
            <a
              href="#certificaciones"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
            >
              {t.nav.certifications}
            </a>
            <a
              href="#feed"
              className="whitespace-nowrap hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
            >
              <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
              {t.nav.feed}
            </a>
          </div>
        </nav>
      </header>

      <main id="main-content">
      {/* HERO SECTION */}
      <section className="pt-12 sm:pt-20 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-start gap-6">
          {/* Status badge + Remote availability */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/60 text-xs font-mono text-slate-700 dark:text-slate-300 shadow-sm">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{t.hero.statusBadge}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200/80 dark:border-cyan-800/60 text-[11px] font-mono text-cyan-700 dark:text-cyan-300">
              <Globe className="w-3 h-3 shrink-0" />
              <span>{t.hero.availability}</span>
            </div>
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
              href={`/api/cv?lang=${lang}`}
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
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`text-[11px] font-mono font-bold ${yearClass}`}>
                            {item.year}
                          </span>
                          {item.kind === "goal" && (
                            <span className="text-[9px] font-mono font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                              {t.timeline.goalTag}
                            </span>
                          )}
                        </div>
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

      {/* PUBLIC CASE STUDIES */}
      <section id="proyectos" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mb-2 font-bold">
              <Boxes className="w-4 h-4" /> {t.projectsSection.pill}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              {t.projectsSection.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              {t.projectsSection.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectList.map((project, idx) => {
            const isOpen = Boolean(openCases[project.id]);
            const regionId = `case-${project.id}`;
            return (
              <article
                key={project.id}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between gap-5 shadow-sm hover:shadow-xl hover:shadow-cyan-500/5"
              >
                <div>
                  {project.coverImage && (
                    <div className="mb-4">
                      <DiagramViewer
                        src={project.coverImage}
                        alt={project.imageAlt || project.title}
                        zoomLabel={t.projectsSection.zoomCover}
                        closeLabel={t.projectsSection.closeViewer}
                        hint={t.projectsSection.viewerHint}
                        thumbClassName="h-44"
                        surfaceClassName={
                          project.coverBg === "dark" ? "bg-[#082433]" : "bg-white"
                        }
                      />
                    </div>
                  )}

                  <span className="inline-block text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 border border-slate-200 dark:border-slate-700 mb-3">
                    {String(idx + 1).padStart(2, "0")} · {project.scopeBadge}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 mb-3">
                    {project.subtitle}
                  </p>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <FormattedText text={project.description} />
                  </p>
                  {project.sourceNote && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-snug">
                      {project.sourceNote}
                    </p>
                  )}

                  {project.caseStudy && (
                    <dl className="mt-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-slate-800/90 space-y-2 text-xs leading-relaxed">
                      <div>
                        <dt className="inline font-mono font-bold uppercase tracking-wide text-[10px] text-amber-700 dark:text-amber-400 mr-1.5">
                          {t.projectsSection.caseLabels.problem}
                        </dt>
                        <dd className="inline text-slate-700 dark:text-slate-300">{project.caseStudy.problem}</dd>
                      </div>
                      <div>
                        <dt className="inline font-mono font-bold uppercase tracking-wide text-[10px] text-cyan-700 dark:text-cyan-400 mr-1.5">
                          {t.projectsSection.caseLabels.decision}
                        </dt>
                        <dd className="inline text-slate-700 dark:text-slate-300">{project.caseStudy.decision}</dd>
                      </div>
                      <div>
                        <dt className="inline font-mono font-bold uppercase tracking-wide text-[10px] text-emerald-700 dark:text-emerald-400 mr-1.5">
                          {t.projectsSection.caseLabels.evidence}
                        </dt>
                        <dd className="inline text-slate-700 dark:text-slate-300">{project.caseStudy.evidence}</dd>
                      </div>
                    </dl>
                  )}
                </div>

                <div>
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

                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        {t.projectsSection.viewRepo}
                        <ArrowUpRight className="w-3 h-3 text-slate-400" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenCases((prev) => ({ ...prev, [project.id]: !prev[project.id] }))}
                      aria-expanded={isOpen}
                      aria-controls={regionId}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    >
                      {isOpen ? t.projectsSection.hideCase : t.projectsSection.viewCase}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  </div>

                  {isOpen && (
                    <div id={regionId} className="mt-4 pt-4 border-t border-dashed border-slate-300 dark:border-slate-700 space-y-4">
                      {project.diagramImage && (
                        <div>
                          <h4 className="text-[11px] font-mono font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                            {t.projectsSection.diagramTitle}
                          </h4>
                          <DiagramViewer
                            src={project.diagramImage}
                            alt={project.diagramAlt || project.title}
                            zoomLabel={t.projectsSection.zoom}
                            closeLabel={t.projectsSection.closeViewer}
                            hint={t.projectsSection.viewerHint}
                            thumbClassName="h-32"
                          />
                        </div>
                      )}

                      {project.details && project.details.length > 0 && (
                        <div>
                          <h4 className="text-[11px] font-mono font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                            {t.projectsSection.details}
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-4 marker:text-cyan-500">
                            {project.details.map((d, dIdx) => (
                              <li key={dIdx}>{d}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {project.impactMetrics && project.impactMetrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-2">
                          {project.impactMetrics.map((m, mIdx) => (
                            <div
                              key={mIdx}
                              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60 text-center"
                            >
                              <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300 font-mono leading-tight">{m.value}</div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{m.label}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {project.evidenceLinks && project.evidenceLinks.length > 0 && (
                        <div>
                          <h4 className="text-[11px] font-mono font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                            {t.projectsSection.evidenceLinks}
                          </h4>
                          <ul className="flex flex-col gap-1.5">
                            {project.evidenceLinks.map((ev, eIdx) => (
                              <li key={eIdx}>
                                <a
                                  href={ev.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                                >
                                  <span>{ev.label}</span>
                                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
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
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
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
            <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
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

        <div className="space-y-10">
          {/* Official Certifications */}
          <div>
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              {t.certificationsSection.officialGroupTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {officialCerts.map((cert, idx) => (
                <div
                  key={`official-${idx}`}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border-2 border-cyan-500/25 dark:border-cyan-500/25 hover:border-cyan-500/60 transition-all flex flex-col justify-between shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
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
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {formatCertDate(cert)}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-2">
                      {cert.name}
                    </h4>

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
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    >
                      {t.certificationsSection.verifyBtn}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Knowledge Badges & Specialized Training */}
          {badgeCerts.length > 0 && (
            <div>
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                {t.certificationsSection.badgesGroupTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {badgeCerts.map((cert, idx) => (
                  <div
                    key={`badge-${idx}`}
                    className="p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                            cert.badgeType === "databricks"
                              ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                              : cert.badgeType === "azure"
                              ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                              : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border border-yellow-500/20"
                          }`}
                        >
                          {cert.issuer}
                        </span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {formatCertDate(cert)}
                        </span>
                      </div>

                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm mb-2">
                        {cert.name}
                      </h4>

                      <div className="flex flex-wrap gap-1.5 my-3">
                        {cert.skills.map((s, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/60"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/70">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                      >
                        {t.certificationsSection.verifyBtn}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      </main>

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
              href={`/api/cv?lang=${lang}`}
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
