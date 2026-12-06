import { Globe, Moon, ShieldCheck, Sun } from "lucide-react";
import { TRANSLATIONS } from "../data/i18n";
import type { AppLanguage, AppView } from "../types/scam";

interface FooterProps {
  language: AppLanguage;
  isDark: boolean;
  onToggleLanguage: (lang: AppLanguage) => void;
  onToggleTheme: () => void;
  onNavigate: (view: AppView) => void;
}

export function Footer({
  language,
  isDark,
  onToggleLanguage,
  onToggleTheme,
  onNavigate,
}: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white/70 dark:border-slate-800/80 dark:bg-[#050911] no-print">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{t.brand}</span>
            </div>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {t.disclaimerBanner}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <button type="button" onClick={() => onNavigate("home")} className="hover:underline">
                {t.navHome}
              </button>
              <button type="button" onClick={() => onNavigate("analyzer")} className="hover:underline">
                {t.navAnalyzer}
              </button>
              <button type="button" onClick={() => onNavigate("dashboard")} className="hover:underline">
                {t.navDashboard}
              </button>
              <button type="button" onClick={() => onNavigate("education")} className="hover:underline">
                {t.navEducation}
              </button>
            </nav>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onToggleLanguage(language === "en" ? "hi" : "en")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/70 whitespace-nowrap shrink-0"
                aria-label={language === "en" ? t.switchToHindi : t.switchToEnglish}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.switchLangShort}</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/70 whitespace-nowrap shrink-0"
                aria-label={isDark ? t.lightMode : t.darkMode}
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span>{isDark ? t.lightModeLabel : t.darkModeLabel}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          {t.footerTagline}
        </div>
      </div>
    </footer>
  );
}
