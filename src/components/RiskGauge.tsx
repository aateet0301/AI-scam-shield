import { AlertOctagon, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { motion } from "motion/react";
import { TRANSLATIONS } from "../data/i18n";
import type { AppLanguage, RiskBreakdownItem, RiskLevel } from "../types/scam";

interface RiskGaugeProps {
  score: number;
  level: RiskLevel;
  breakdown: RiskBreakdownItem[];
  language?: AppLanguage;
}

const LEVEL_STYLES: Record<
  RiskLevel,
  {
    stroke: string;
    textColor: string;
    surfaceBg: string;
    Icon: typeof CheckCircle2;
  }
> = {
  LOW: {
    stroke: "#10B981",
    textColor: "text-emerald-700 dark:text-emerald-400",
    surfaceBg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-500/30",
    Icon: CheckCircle2,
  },
  MEDIUM: {
    stroke: "#F59E0B",
    textColor: "text-amber-700 dark:text-amber-400",
    surfaceBg: "bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-500/30",
    Icon: Info,
  },
  HIGH: {
    stroke: "#F97316",
    textColor: "text-orange-700 dark:text-orange-400",
    surfaceBg: "bg-orange-50 border-orange-200 dark:bg-orange-950/40 dark:border-orange-500/30",
    Icon: AlertTriangle,
  },
  CRITICAL: {
    stroke: "#EF4444",
    textColor: "text-red-700 dark:text-red-400",
    surfaceBg: "bg-red-50 border-red-200 dark:bg-red-950/40 dark:border-red-500/30",
    Icon: AlertOctagon,
  },
};

export function RiskGauge({ score, level, breakdown, language = "en" }: RiskGaugeProps) {
  const t = TRANSLATIONS[language];
  const style = LEVEL_STYLES[level];
  const Icon = style.Icon;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const targetOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
      {/* Circular Risk Meter */}
      <div className="flex flex-col items-center justify-center md:col-span-5">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <svg
            viewBox="0 0 140 140"
            className="h-40 w-40 -rotate-90"
            role="img"
            aria-label={`Risk score ${clamped} out of 100`}
          >
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-slate-200 dark:text-slate-800"
            />
            <motion.circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={style.stroke}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: targetOffset }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              {clamped}
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">/ 100</span>
          </div>
        </div>

        <div
          className={`mt-3 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold tracking-wide ${style.surfaceBg} ${style.textColor}`}
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.riskLevels[level]}</span>
        </div>
      </div>

      {/* Factor Breakdown Bars */}
      <div className="space-y-3 md:col-span-7">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t.riskFactorBreakdown}</div>
        {breakdown.map((item) => {
          const barColor =
            item.status === "flagged"
              ? item.weight >= 60
                ? "bg-red-500"
                : "bg-amber-500"
              : item.status === "uncertain"
                ? "bg-sky-500"
                : "bg-emerald-500/70";

          const statusText = t.factorStatuses[item.status];

          return (
            <div key={item.factor} className="space-y-1">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="truncate font-medium text-slate-700 dark:text-slate-200">{item.factor}</span>
                <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                  {statusText} · {item.weight}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <motion.div
                  className={`h-full rounded-full ${barColor}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: Math.max(0.04, item.weight / 100) }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  style={{ originX: 0 }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
