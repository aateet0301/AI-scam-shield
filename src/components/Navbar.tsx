import { Globe, Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { TRANSLATIONS } from "../data/i18n";
import type { AppLanguage, AppView } from "../types/scam";

interface NavbarProps {
  activeView: AppView;
  language: AppLanguage;
  onNavigate: (view: AppView) => void;
  onToggleLanguage: (lang: AppLanguage) => void;
}

export function Navbar({ activeView, language, onNavigate, onToggleLanguage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navItems: Array<{ id: AppView; label: string }> = [
    { id: "home", label: t.navHome },
    { id: "analyzer", label: t.navAnalyzer },
    { id: "dashboard", label: t.navDashboard },
    { id: "education", label: t.navEducation },
  ];

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060B14]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md"
        >
          <ShieldCheck className="h-5 w-5 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0">
            {t.brand}
          </span>
        </button>

        {/* Zone 2: 4 single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded ${
                  isActive
                    ? "text-cyan-700 dark:text-cyan-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-cyan-600 dark:bg-cyan-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + primary action + mobile menu button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLanguage(language === "en" ? "hi" : "en")}
            aria-label={language === "en" ? t.switchToHindi : t.switchToEnglish}
            title={language === "en" ? t.switchToHindi : t.switchToEnglish}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0C1424] dark:text-slate-200 dark:hover:bg-slate-800/80 whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
            <span>{language === "en" ? "हिंदी" : "English"}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect("analyzer")}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
          >
            {t.ctaAnalyze}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenuLabel : t.openMenuLabel}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/70"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#08101D]">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-cyan-50 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect("analyzer")}
              className="mt-2 w-full rounded-lg bg-cyan-600 px-4 py-2.5 text-center text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950"
            >
              {t.ctaAnalyze}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
