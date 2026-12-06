import { TRANSLATIONS } from "../data/i18n";
import type { AppLanguage, UrlDetails } from "../types/scam";

interface UrlAnatomyXRayProps {
  details: UrlDetails;
  language?: AppLanguage;
}

export function UrlAnatomyXRay({ details, language = "en" }: UrlAnatomyXRayProps) {
  const t = TRANSLATIONS[language];
  const isHttp = details.protocol === "http";
  const hasSubdomainTrap = Boolean(details.subdomainPart);
  const domainSuspicious = Boolean(
    details.lookalikeTarget || details.hasSuspiciousTld || details.isShortener || details.isIpAddress
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#08101D]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-display text-xs font-semibold text-slate-900 dark:text-white">{t.urlAnatomyTitle}</h4>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{t.urlAnatomyHint}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-stretch gap-2 font-mono text-xs">
        {/* Protocol */}
        <div
          className={`rounded-lg border px-2.5 py-2 ${
            isHttp
              ? "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200"
              : "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:text-emerald-200"
          }`}
        >
          <div className="text-[10px] font-sans font-semibold opacity-75">{t.urlProtocol}</div>
          <div className="mt-0.5 font-semibold">{details.protocol}://</div>
        </div>

        {/* Subdomain Decoy (if present) */}
        {hasSubdomainTrap && (
          <div
            className={`rounded-lg border px-2.5 py-2 ${
              details.lookalikeTarget
                ? "border-orange-300 bg-orange-50 text-orange-900 dark:border-orange-500/40 dark:bg-orange-950/40 dark:text-orange-200"
                : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-200"
            }`}
          >
            <div className="text-[10px] font-sans font-semibold opacity-75">{t.urlSubdomain}</div>
            <div className="mt-0.5 font-semibold">{details.subdomainPart}.</div>
          </div>
        )}

        {/* True Registrable Domain */}
        <div
          className={`rounded-lg border px-3 py-2 ${
            domainSuspicious
              ? "border-red-400 bg-red-50 text-red-950 dark:border-red-500/60 dark:bg-red-950/50 dark:text-red-200"
              : "border-cyan-300 bg-cyan-50 text-cyan-950 dark:border-cyan-500/40 dark:bg-cyan-950/40 dark:text-cyan-200"
          }`}
        >
          <div className="text-[10px] font-sans font-semibold opacity-80">{t.urlOwnerDomain}</div>
          <div className="mt-0.5 font-bold">{details.registrableDomain}</div>
        </div>

        {/* Path & Query */}
        {(details.path !== "/" || details.queryKeys.length > 0) && (
          <div className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-slate-700 dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-300">
            <div className="text-[10px] font-sans font-semibold opacity-75">{t.urlPathQuery}</div>
            <div className="mt-0.5 truncate">
              {details.path}
              {details.queryKeys.length > 0 ? `?${details.queryKeys.join("&")}` : ""}
            </div>
          </div>
        )}
      </div>

      {hasSubdomainTrap && details.lookalikeTarget && (
        <p className="mt-2.5 text-xs leading-relaxed text-orange-800 dark:text-orange-300">
          {t.urlDeceptionPrefix}
          {details.subdomainPart}
          {t.urlDeceptionMid} <span className="font-mono font-semibold">{details.registrableDomain}</span>
          {t.urlDeceptionSuffix}
        </p>
      )}
    </div>
  );
}
