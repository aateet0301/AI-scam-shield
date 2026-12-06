import {
  ArrowRight,
  Eye,
  Filter,
  Lock,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { TRANSLATIONS } from "../data/i18n";
import type { AnalysisMode, AppLanguage, HistoryEntry, RiskLevel, ScamAnalysisResult } from "../types/scam";
import { AnalysisReport } from "./AnalysisReport";

interface DashboardViewProps {
  history: HistoryEntry[];
  saveEnabled: boolean;
  language: AppLanguage;
  onToggleSave: (enabled: boolean) => void;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
  onQuickAnalyze: () => void;
  onNotify: (msg: string) => void;
}

const RISK_LEVELS: RiskLevel[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

const RISK_BAR_COLORS: Record<RiskLevel, string> = {
  CRITICAL: "bg-red-500",
  HIGH: "bg-orange-500",
  MEDIUM: "bg-amber-500",
  LOW: "bg-emerald-500",
};

const RISK_TEXT_COLORS: Record<RiskLevel, string> = {
  CRITICAL: "text-red-700 dark:text-red-400",
  HIGH: "text-orange-700 dark:text-orange-400",
  MEDIUM: "text-amber-700 dark:text-amber-400",
  LOW: "text-emerald-700 dark:text-emerald-400",
};

function getLocalizedMode(mode: AnalysisMode, language: AppLanguage): string {
  const t = TRANSLATIONS[language];
  if (mode === "message") return t.modeMessage;
  if (mode === "email") return t.modeEmail;
  if (mode === "url") return t.modeUrl;
  return t.modeImage;
}

export function DashboardView({
  history,
  saveEnabled,
  language,
  onToggleSave,
  onDeleteEntry,
  onClearAll,
  onQuickAnalyze,
  onNotify,
}: DashboardViewProps) {
  const t = TRANSLATIONS[language];
  const locale = language === "hi" ? "hi-IN" : undefined;
  const [searchQuery, setSearchQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState<"ALL" | RiskLevel>("ALL");
  const [modeFilter, setModeFilter] = useState<"ALL" | AnalysisMode>("ALL");
  const [selectedReport, setSelectedReport] = useState<ScamAnalysisResult | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const stats = useMemo(() => {
    const total = history.length;
    const highOrCritical = history.filter(
      (h) => h.result.riskLevel === "HIGH" || h.result.riskLevel === "CRITICAL"
    ).length;
    const avgScore =
      total > 0
        ? Math.round(history.reduce((sum, item) => sum + item.result.riskScore, 0) / total)
        : 0;

    const riskCounts: Record<RiskLevel, number> = {
      CRITICAL: 0,
      HIGH: 0,
      MEDIUM: 0,
      LOW: 0,
    };
    const categoryCounts = new Map<string, number>();

    for (const item of history) {
      riskCounts[item.result.riskLevel] += 1;
      for (const cat of item.result.scamCategory) {
        categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1);
      }
    }

    const topCategories = Array.from(categoryCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return { total, highOrCritical, avgScore, riskCounts, topCategories };
  }, [history]);

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return history.filter((entry) => {
      if (riskFilter !== "ALL" && entry.result.riskLevel !== riskFilter) return false;
      if (modeFilter !== "ALL" && entry.mode !== modeFilter) return false;
      if (q) {
        const hay = `${entry.previewLabel} ${entry.result.summary} ${entry.result.scamCategory.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [history, riskFilter, modeFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.dashboardTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{t.dashboardSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onToggleSave(!saveEnabled)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0C1424] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Lock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>
              {t.localHistoryLabel} {saveEnabled ? t.historyOn : t.historyPaused}
            </span>
          </button>

          <button
            type="button"
            onClick={onQuickAnalyze}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0"
          >
            <span>{t.quickAnalyze}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Real Browser-Only KPI Summary */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1424]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.kpiStoredTitle}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {stats.total}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{t.kpiStoredSub}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1424]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.kpiHighTitle}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-orange-600 dark:text-orange-400 tabular-nums">
            {stats.highOrCritical}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{t.kpiHighSub}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1424]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.kpiAvgTitle}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {stats.total > 0 ? `${stats.avgScore} / 100` : "—"}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{t.kpiAvgSub}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1424]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.kpiTopTitle}</div>
          <div className="mt-2 truncate font-display text-base font-bold text-cyan-700 dark:text-cyan-400">
            {stats.topCategories[0]?.[0] ?? t.kpiTopEmpty}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {stats.topCategories[0] ? `${stats.topCategories[0][1]} ${t.kpiOccurrenceSuffix}` : t.kpiTopEmptySub}
          </div>
        </div>
      </div>

      {/* Charts & Safety Tips Row */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Risk Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-[#0C1424]">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{t.riskDistTitle}</h2>
          {stats.total === 0 ? (
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{t.riskDistEmpty}</p>
          ) : (
            <div className="mt-4 space-y-3">
              {RISK_LEVELS.map((level) => {
                const count = stats.riskCounts[level];
                const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <div key={level} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-semibold ${RISK_TEXT_COLORS[level]}`}>{t.riskShortLabels[level]}</span>
                      <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className={`h-full rounded-full ${RISK_BAR_COLORS[level]}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Category Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-[#0C1424]">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{t.catDistTitle}</h2>
          {stats.topCategories.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{t.catDistEmpty}</p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.topCategories.map(([cat, count]) => {
                const pct = Math.round((count / stats.total) * 100);
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-slate-700 dark:text-slate-200">{cat}</span>
                      <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">{count}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className="h-full rounded-full bg-cyan-500" style={{ width: `${Math.min(100, pct)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Actionable Safety Tips */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-[#0C1424]">
          <div className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
            <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>{t.checklistTitle}</span>
          </div>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t.checklistItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* History Search, Filters & Records Table */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C1424]">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 lg:flex-row lg:items-center dark:border-slate-800">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.recentAnalysesTitle} ({filteredHistory.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.recentAnalysesNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchHistoryPlaceholder}
                aria-label={t.searchHistoryPlaceholder}
                className="w-48 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value as "ALL" | RiskLevel)}
                aria-label={t.allRisks}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
              >
                <option value="ALL">{t.allRisks}</option>
                <option value="CRITICAL">{t.riskShortLabels.CRITICAL}</option>
                <option value="HIGH">{t.riskShortLabels.HIGH}</option>
                <option value="MEDIUM">{t.riskShortLabels.MEDIUM}</option>
                <option value="LOW">{t.riskShortLabels.LOW}</option>
              </select>

              <select
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value as "ALL" | AnalysisMode)}
                aria-label={t.allTypes}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
              >
                <option value="ALL">{t.allTypes}</option>
                <option value="message">{t.modeMessage}</option>
                <option value="email">{t.modeEmail}</option>
                <option value="url">{t.modeUrl}</option>
                <option value="image">{t.modeImage}</option>
              </select>
            </div>

            {history.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-950/30 whitespace-nowrap shrink-0"
              >
                {t.clearAll}
              </button>
            )}
            {confirmClear && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                    setSelectedReport(null);
                    onNotify(t.toastClearedAll);
                  }}
                  className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                >
                  {t.confirmDeleteAll}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  {t.cancelLabel}
                </button>
              </div>
            )}
          </div>
        </div>

        {history.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t.noStoredTitle}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.noStoredSub}</p>
            <button
              type="button"
              onClick={onQuickAnalyze}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950"
            >
              <span>{t.runFirstAnalysis}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">{t.noMatchingHistory}</div>
        ) : (
          <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
            {filteredHistory.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`font-mono font-bold ${RISK_TEXT_COLORS[entry.result.riskLevel]}`}>
                      {t.riskShortLabels[entry.result.riskLevel]} ({entry.result.riskScore}/100)
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-400">
                      {getLocalizedMode(entry.mode, language)}
                    </span>
                    {entry.isDemo && (
                      <>
                        <span aria-hidden="true" className="text-slate-400">
                          ·
                        </span>
                        <span className="text-cyan-700 dark:text-cyan-400">{t.demoBadge}</span>
                      </>
                    )}
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {new Date(entry.createdAt).toLocaleString(locale)}
                    </span>
                  </div>
                  <div className="mt-1 truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                    {entry.previewLabel}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                    {entry.result.scamCategory.join(" · ")}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedReport(entry.result)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.viewReport}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteEntry(entry.id);
                      onNotify(t.toastDeletedOne);
                    }}
                    aria-label={t.deleteReportAria}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal / Drawer for Viewing Stored Report */}
      {selectedReport && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/75 p-4 sm:p-6 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={t.viewReport}
        >
          <div className="relative my-6 w-full max-w-4xl">
            <button
              type="button"
              onClick={() => setSelectedReport(null)}
              aria-label={t.closeReport}
              className="mb-3 ml-auto flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 no-print"
            >
              <X className="h-4 w-4" />
              <span>{t.closeReport}</span>
            </button>
            <AnalysisReport result={selectedReport} language={language} onNotify={onNotify} />
          </div>
        </div>
      )}
    </div>
  );
}
