import { motion } from "motion/react";
import { TRANSLATIONS } from "../data/i18n";
import type { AppLanguage } from "../types/scam";

interface AnimatedShieldVisualProps {
  language?: AppLanguage;
}

export function AnimatedShieldVisual({ language = "en" }: AnimatedShieldVisualProps) {
  const t = TRANSLATIONS[language];

  return (
    <div
      className="relative flex h-full min-h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 p-6 dark:border-slate-800/90 dark:bg-[#0A1220]"
      aria-label="Animated AI Scam Shield inspection diagram"
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.14) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <svg
          viewBox="0 0 320 260"
          className="h-56 w-full max-w-[300px]"
          role="img"
          aria-label="Cybersecurity shield scanning incoming digital threats"
        >
          <defs>
            <linearGradient id="shieldBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0E7490" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#0369A1" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#065F46" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="shieldStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>

          {/* Concentric inspection rings */}
          <motion.circle
            cx="160"
            cy="130"
            r="102"
            fill="none"
            stroke="#22D3EE"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            style={{ originX: "160px", originY: "130px" }}
          />
          <motion.circle
            cx="160"
            cy="130"
            r="80"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.25"
            strokeWidth="1.25"
            strokeDasharray="16 10"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            style={{ originX: "160px", originY: "130px" }}
          />

          {/* Shield outer silhouette */}
          <motion.path
            d="M160 36 L228 62 V124 C228 172 197 207 160 224 C123 207 92 172 92 124 V62 L160 36 Z"
            fill="url(#shieldBodyGrad)"
            stroke="url(#shieldStrokeGrad)"
            strokeWidth="2.5"
            initial={{ scale: 0.96, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            style={{ originX: "160px", originY: "130px" }}
          />

          {/* Inner shield check geometry */}
          <path
            d="M160 56 L210 75 V122 C210 159 186 187 160 201 C134 187 110 159 110 122 V75 L160 56 Z"
            fill="#060B14"
            fillOpacity="0.65"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Central verification emblem */}
          <path
            d="M139 128 L154 143 L184 111"
            fill="none"
            stroke="#34D399"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Scanner sweep line inside shield */}
          <motion.line
            x1="114"
            x2="206"
            y1="82"
            y2="82"
            stroke="#22D3EE"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            animate={{ y: [0, 96, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>

        {/* Grounded 3-column capability readout inside visual frame */}
        <div className="mt-4 grid w-full grid-cols-3 divide-x divide-slate-800 rounded-xl border border-slate-800 bg-[#060B14]/90 text-center">
          <div className="px-2 py-2.5">
            <div className="font-mono text-xs font-semibold text-cyan-300 tabular-nums">{t.shieldModesValue}</div>
            <div className="mt-0.5 text-[11px] text-slate-400">{t.shieldModesLabel}</div>
          </div>
          <div className="px-2 py-2.5">
            <div className="font-mono text-xs font-semibold text-emerald-300 tabular-nums">0–100</div>
            <div className="mt-0.5 text-[11px] text-slate-400">{t.shieldScoreLabel}</div>
          </div>
          <div className="px-2 py-2.5">
            <div className="font-mono text-xs font-semibold text-sky-300">{t.shieldSafeValue}</div>
            <div className="mt-0.5 text-[11px] text-slate-400">{t.shieldSafeLabel}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
