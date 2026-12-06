import { CheckCircle2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnalyzerWorkspace } from "./components/AnalyzerWorkspace";
import { DashboardView } from "./components/DashboardView";
import { EducationCenter } from "./components/EducationCenter";
import { Footer } from "./components/Footer";
import { LandingPage } from "./components/LandingPage";
import { Navbar } from "./components/Navbar";
import { TRANSLATIONS } from "./data/i18n";
import { useAnalysisHistory } from "./hooks/useAnalysisHistory";
import type { AnalysisMode, AppLanguage, AppView } from "./types/scam";

const LANGUAGE_STORAGE_KEY = "scam_shield_language_v1";

function loadInitialLanguage(): AppLanguage {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "hi" || saved === "en") return saved;
  } catch {
    // Ignore storage access failures
  }
  return "en";
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>("home");
  const [analyzerMode, setAnalyzerMode] = useState<AnalysisMode>("message");
  const [language, setLanguage] = useState<AppLanguage>(loadInitialLanguage);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [toast, setToast] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  const { history, saveEnabled, addEntry, deleteEntry, clearHistory, toggleSaveEnabled } =
    useAnalysisHistory();

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access failures
    }
  }, [language]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [activeView]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleStartMode = (mode: AnalysisMode) => {
    setAnalyzerMode(mode);
    setActiveView("analyzer");
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-[#060B14] dark:text-slate-100">
      <Navbar
        activeView={activeView}
        language={language}
        onNavigate={setActiveView}
        onToggleLanguage={setLanguage}
      />

      <main className="flex-1">
        {activeView === "home" && (
          <LandingPage
            language={language}
            onNavigate={setActiveView}
            onStartMode={handleStartMode}
          />
        )}

        {activeView === "analyzer" && (
          <AnalyzerWorkspace
            mode={analyzerMode}
            language={language}
            isDark={isDark}
            onModeChange={setAnalyzerMode}
            onToggleLanguage={setLanguage}
            onToggleTheme={() => setIsDark((d) => !d)}
            onAnalysisComplete={addEntry}
            onNotify={showToast}
          />
        )}

        {activeView === "dashboard" && (
          <DashboardView
            history={history}
            saveEnabled={saveEnabled}
            language={language}
            onToggleSave={toggleSaveEnabled}
            onDeleteEntry={deleteEntry}
            onClearAll={clearHistory}
            onQuickAnalyze={() => setActiveView("analyzer")}
            onNotify={showToast}
          />
        )}

        {activeView === "education" && <EducationCenter language={language} />}
      </main>

      <Footer
        language={language}
        isDark={isDark}
        onToggleLanguage={setLanguage}
        onToggleTheme={() => setIsDark((d) => !d)}
        onNavigate={setActiveView}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-900 shadow-lg dark:border-slate-700 dark:bg-[#0C1424] dark:text-slate-100 no-print"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label={t.dismissToast}
            className="ml-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
