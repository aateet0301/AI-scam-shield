import {
  ArrowRight,
  ChevronDown,
  Eye,
  FileWarning,
  Link2,
  Lock,
  MailWarning,
  MessageSquareWarning,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { TRANSLATIONS } from "../data/i18n";
import type { AppLanguage, AppView } from "../types/scam";
import { AnimatedShieldVisual } from "./AnimatedShieldVisual";

interface LandingPageProps {
  language: AppLanguage;
  onNavigate: (view: AppView) => void;
  onStartMode: (mode: "message" | "email" | "url" | "image") => void;
}

const MODULE_ICONS = {
  message: MessageSquareWarning,
  email: MailWarning,
  url: Link2,
  image: Eye,
};

export function LandingPage({ language, onNavigate, onStartMode }: LandingPageProps) {
  const t = TRANSLATIONS[language];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const scrollToProtection = () => {
    const el = document.getElementById("how-it-works");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">{t.heroEyebrow}</p>
          <h1
            className="mt-3 font-display font-bold tracking-tight text-slate-900 dark:text-white"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)", lineHeight: 1.08, textWrap: "balance" }}
          >
            {t.heroHeadline}
          </h1>
          <p className="mt-3 font-display text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
            {t.heroSubheadline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate("analyzer")}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              <span>{t.ctaAnalyze}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollToProtection}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span>{t.heroSecondaryCta}</span>
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span>{t.heroTags[0]}</span>
            <span aria-hidden="true">·</span>
            <span>{t.heroTags[1]}</span>
            <span aria-hidden="true">·</span>
            <span>{t.heroTags[2]}</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <AnimatedShieldVisual language={language} />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mt-20 border-t border-slate-200 pt-14 dark:border-slate-800/80">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.howItWorksTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.howItWorksSubtitle}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.steps.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C1424]"
            >
              <div className="font-display text-sm font-semibold text-cyan-700 dark:text-cyan-400">{item.step}</div>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Four Inspection Modes (Interactive Quick Launch) */}
      <section className="mt-20 border-t border-slate-200 pt-14 dark:border-slate-800/80">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.modulesTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{t.modulesSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("education")}
            className="text-sm font-medium text-cyan-700 hover:underline dark:text-cyan-400 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            {t.browseGuides}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.modules.map((mod) => {
            const Icon = MODULE_ICONS[mod.mode];
            return (
              <button
                key={mod.mode}
                type="button"
                onClick={() => onStartMode(mod.mode)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-cyan-500/60 dark:border-slate-800 dark:bg-[#0C1424] dark:hover:border-cyan-500/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{mod.badge}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{mod.desc}</p>
                </div>
                <div className="mt-4 text-xs font-semibold text-cyan-700 dark:text-cyan-400">{mod.cta}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Supported Scam Categories + Real-World Use Cases */}
      <section className="mt-20 border-t border-slate-200 pt-14 dark:border-slate-800/80">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.useCasesTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t.useCasesSubtitle}</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.useCasesAudiences[0].title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.useCasesAudiences[0].desc}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.useCasesAudiences[1].title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.useCasesAudiences[1].desc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {t.scamCategoryChips.map((cat) => (
                <div
                  key={cat}
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-[#0C1424] dark:text-slate-200"
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Security Transparency */}
      <section className="mt-20 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0C1424]">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{t.securityEyebrow}</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
              {t.securityTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t.securityDesc}</p>
          </div>
          <div className="shrink-0 rounded-xl border border-amber-300/60 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 md:max-w-xs dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.scopeNoticeTitle}</span>
            </div>
            <p className="mt-1.5">{t.disclaimerBanner}</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mt-20 border-t border-slate-200 pt-14 dark:border-slate-800/80">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{t.faqTitle}</h2>
        <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0C1424]">
          {t.faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800/40"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
