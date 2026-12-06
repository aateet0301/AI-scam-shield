import {
  AlertCircle,
  FlaskConical,
  Globe,
  ImagePlus,
  Link2,
  Loader2,
  Mail,
  MessageSquare,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Trash2,
} from "lucide-react";
import { type ChangeEvent, type FormEvent, useMemo, useState } from "react";
import { getDemoScenarios } from "../data/demoScenarios";
import { TRANSLATIONS } from "../data/i18n";
import {
  analyzeEmailApi,
  analyzeImageApi,
  analyzeMessageApi,
  analyzeUrlApi,
} from "../services/apiClient";
import type { AnalysisMode, AppLanguage, DemoScenario, ScamAnalysisResult } from "../types/scam";
import { AnalysisReport } from "./AnalysisReport";

interface AnalyzerWorkspaceProps {
  mode: AnalysisMode;
  language: AppLanguage;
  isDark: boolean;
  onModeChange: (mode: AnalysisMode) => void;
  onToggleLanguage: (lang: AppLanguage) => void;
  onToggleTheme: () => void;
  onAnalysisComplete: (result: ScamAnalysisResult, previewLabel: string, isDemo?: boolean) => void;
  initialReport?: ScamAnalysisResult | null;
  onNotify: (msg: string) => void;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function AnalyzerWorkspace({
  mode,
  language,
  isDark,
  onModeChange,
  onToggleLanguage,
  onToggleTheme,
  onAnalysisComplete,
  initialReport,
  onNotify,
}: AnalyzerWorkspaceProps) {
  const t = TRANSLATIONS[language];
  const demoScenarios = useMemo(() => getDemoScenarios(language), [language]);

  // Form states per mode
  const [msgContent, setMsgContent] = useState("");
  const [msgContext, setMsgContext] = useState("");

  const [emailSender, setEmailSender] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailAttachments, setEmailAttachments] = useState("");
  const [emailBody, setEmailBody] = useState("");

  const [urlInput, setUrlInput] = useState("");
  const [urlContext, setUrlContext] = useState("");

  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<"image/png" | "image/jpeg" | null>(null);
  const [imageFileName, setImageFileName] = useState<string>("");
  const [imageNotes, setImageNotes] = useState("");

  // Execution states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeReport, setActiveReport] = useState<ScamAnalysisResult | null>(initialReport ?? null);
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);

  const activeDemo = useMemo(
    () => demoScenarios.find((d) => d.id === activeDemoId) ?? null,
    [demoScenarios, activeDemoId]
  );

  const modes: Array<{ id: AnalysisMode; label: string; Icon: typeof MessageSquare }> = [
    { id: "message", label: t.modeMessage, Icon: MessageSquare },
    { id: "email", label: t.modeEmail, Icon: Mail },
    { id: "url", label: t.modeUrl, Icon: Link2 },
    { id: "image", label: t.modeImage, Icon: ImagePlus },
  ];

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      setError(t.errUnsupportedImage);
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError(t.errImageTooLarge);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      const base64 = dataUrl.split(",")[1] ?? "";
      setImagePreviewUrl(dataUrl);
      setImageBase64(base64);
      setImageMime(file.type === "image/png" ? "image/png" : "image/jpeg");
      setImageFileName(file.name);
    };
    reader.onerror = () => {
      setError(t.errImageRead);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImagePreviewUrl(null);
    setImageBase64(null);
    setImageMime(null);
    setImageFileName("");
  };

  const executeAnalysis = async (targetMode: AnalysisMode, overrideDemo?: DemoScenario) => {
    setError(null);
    setLoading(true);
    if (!overrideDemo) {
      setActiveDemoId(null);
    }

    try {
      let result: ScamAnalysisResult;
      let previewLabel = "";

      if (targetMode === "message") {
        const content = overrideDemo?.payload.content ?? msgContent;
        const contextHint = overrideDemo?.payload.contextHint ?? msgContext;
        if (content.trim().length < 10) {
          throw new Error(t.errMinMsg);
        }
        result = await analyzeMessageApi({
          content,
          contextHint: contextHint.trim() || undefined,
          language,
        });
        previewLabel = content;
      } else if (targetMode === "email") {
        const sender = overrideDemo?.payload.sender ?? emailSender;
        const subject = overrideDemo?.payload.subject ?? emailSubject;
        const attachments = overrideDemo?.payload.attachmentsMentioned ?? emailAttachments;
        const body = overrideDemo?.payload.body ?? emailBody;
        if (body.trim().length < 10) {
          throw new Error(t.errMinEmail);
        }
        result = await analyzeEmailApi({
          sender: sender.trim() || undefined,
          subject: subject.trim() || undefined,
          attachmentsMentioned: attachments.trim() || undefined,
          body,
          language,
        });
        previewLabel = subject || sender || body;
      } else if (targetMode === "url") {
        const url = overrideDemo?.payload.url ?? urlInput;
        const context = overrideDemo?.payload.context ?? urlContext;
        if (url.trim().length < 4) {
          throw new Error(t.errInvalidUrl);
        }
        result = await analyzeUrlApi({
          url,
          context: context.trim() || undefined,
          language,
        });
        previewLabel = url;
      } else {
        if (!imageBase64 || !imageMime) {
          throw new Error(t.errUploadFirst);
        }
        result = await analyzeImageApi({
          imageBase64,
          mimeType: imageMime,
          fileName: imageFileName || undefined,
          notes: imageNotes.trim() || undefined,
          language,
        });
        previewLabel = imageFileName || imageNotes || t.modeImage;
      }

      setActiveReport(result);
      onAnalysisComplete(result, previewLabel, Boolean(overrideDemo));
      onNotify(
        `${overrideDemo ? t.toastDemoDone : t.toastAnalysisDone}: ${t.riskLevels[result.riskLevel]} (${
          result.riskScore
        }/100)`
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : t.errGenericAnalyze;
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void executeAnalysis(mode);
  };

  const handleRunDemo = (demo: DemoScenario) => {
    onModeChange(demo.mode);
    setActiveDemoId(demo.id);

    if (demo.mode === "message") {
      setMsgContent(demo.payload.content ?? "");
      setMsgContext(demo.payload.contextHint ?? "");
    } else if (demo.mode === "email") {
      setEmailSender(demo.payload.sender ?? "");
      setEmailSubject(demo.payload.subject ?? "");
      setEmailAttachments(demo.payload.attachmentsMentioned ?? "");
      setEmailBody(demo.payload.body ?? "");
    } else if (demo.mode === "url") {
      setUrlInput(demo.payload.url ?? "");
      setUrlContext(demo.payload.context ?? "");
    }

    void executeAnalysis(demo.mode, demo);
  };

  const handleInspectExtractedUrl = (extractedUrl: string) => {
    onModeChange("url");
    setUrlInput(extractedUrl);
    setUrlContext(t.extractedUrlContext);
    setActiveDemoId(null);
    void (async () => {
      setError(null);
      setLoading(true);
      try {
        const res = await analyzeUrlApi({
          url: extractedUrl,
          context: t.extractedUrlContext,
          language,
        });
        setActiveReport(res);
        onAnalysisComplete(res, extractedUrl, false);
        onNotify(`${t.toastUrlXrayDone}: ${t.riskLevels[res.riskLevel]} (${res.riskScore}/100)`);
      } catch (err) {
        setError(err instanceof Error ? err.message : t.errUrlInspect);
      } finally {
        setLoading(false);
      }
    })();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Workspace Header & Utility Toolbar */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end no-print">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.analyzerTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{t.analyzerSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLanguage(language === "en" ? "hi" : "en")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0C1424] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === "en" ? t.switchToHindi : t.switchToEnglish}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0C1424] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{isDark ? t.lightMode : t.darkMode}</span>
          </button>
        </div>
      </div>

      {/* Interactive Demonstration Scenarios Bar */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0C1424] no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.demoBannerTitle}</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.demoBannerHint}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {demoScenarios.map((demo) => {
            const isSelected = activeDemoId === demo.id;
            return (
              <button
                key={demo.id}
                type="button"
                disabled={loading}
                onClick={() => handleRunDemo(demo)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 ${
                  isSelected
                    ? "border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400 dark:bg-cyan-950/60 dark:text-cyan-200"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-400 hover:text-slate-900 dark:border-slate-800 dark:bg-[#08101D] dark:text-slate-300 dark:hover:border-cyan-500/60 dark:hover:text-white"
                }`}
                title={`${demo.title} — ${demo.expectedNature}`}
              >
                {t.demoChipPrefix} {demo.shortLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split Grid: Input Panel + Results Panel */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Input Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-[#0C1424] no-print">
          {/* Segmented Mode Tabs */}
          <div
            className="grid grid-cols-4 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#060B14]"
            role="tablist"
            aria-label={t.analysisModesAria}
          >
            {modes.map((m) => {
              const Icon = m.Icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onModeChange(m.id);
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-white text-slate-900 shadow-xs dark:bg-[#131F35] dark:text-cyan-300"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{m.label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === "message" && (
              <>
                <div>
                  <label htmlFor="msg-content" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.msgLabel}
                  </label>
                  <textarea
                    id="msg-content"
                    rows={7}
                    value={msgContent}
                    onChange={(e) => setMsgContent(e.target.value)}
                    placeholder={t.msgPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>{t.minCharsLabel}</span>
                    <span>{msgContent.length} / 8000</span>
                  </div>
                </div>
                <div>
                  <label htmlFor="msg-context" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.msgContextLabel}
                  </label>
                  <input
                    id="msg-context"
                    type="text"
                    value={msgContext}
                    onChange={(e) => setMsgContext(e.target.value)}
                    placeholder={t.msgContextPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                  />
                </div>
              </>
            )}

            {mode === "email" && (
              <>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email-sender"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.emailSenderLabel}
                    </label>
                    <input
                      id="email-sender"
                      type="text"
                      value={emailSender}
                      onChange={(e) => setEmailSender(e.target.value)}
                      placeholder={t.emailSenderPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email-attachments"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.emailAttachmentsLabel}
                    </label>
                    <input
                      id="email-attachments"
                      type="text"
                      value={emailAttachments}
                      onChange={(e) => setEmailAttachments(e.target.value)}
                      placeholder={t.emailAttachmentsPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {t.emailSubjectLabel}
                  </label>
                  <input
                    id="email-subject"
                    type="text"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    placeholder={t.emailSubjectPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="email-body" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.emailBodyLabel}
                  </label>
                  <textarea
                    id="email-body"
                    rows={6}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    placeholder={t.emailBodyPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                  />
                </div>
              </>
            )}

            {mode === "url" && (
              <>
                <div>
                  <label htmlFor="url-input" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.urlLabel}
                  </label>
                  <input
                    id="url-input"
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder={t.urlPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                  />
                  <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{t.urlSafetyGuarantee}</p>
                </div>
                <div>
                  <label htmlFor="url-context" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.urlContextLabel}
                  </label>
                  <input
                    id="url-context"
                    type="text"
                    value={urlContext}
                    onChange={(e) => setUrlContext(e.target.value)}
                    placeholder={t.urlContextPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                  />
                </div>
              </>
            )}

            {mode === "image" && (
              <>
                <div>
                  <label
                    htmlFor="screenshot-upload"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {t.imageLabel}
                  </label>
                  {!imagePreviewUrl ? (
                    <label
                      htmlFor="screenshot-upload"
                      className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition-colors hover:border-cyan-500 dark:border-slate-700 dark:bg-[#060B14] dark:hover:border-cyan-500"
                    >
                      <ImagePlus className="h-7 w-7 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      <span className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                        {t.imageDropTitle}
                      </span>
                      <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.imageDropSubtitle}</span>
                      <input
                        id="screenshot-upload"
                        type="file"
                        accept="image/png,image/jpeg,image/jpg"
                        onChange={handleImageSelect}
                        className="sr-only"
                      />
                    </label>
                  ) : (
                    <div className="mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#060B14]">
                      <img
                        src={imagePreviewUrl}
                        alt="Uploaded screenshot preview"
                        className="max-h-56 w-full object-contain p-2"
                      />
                      <div className="flex items-center justify-between border-t border-slate-200 px-3 py-2 text-xs dark:border-slate-800">
                        <span className="truncate font-mono text-slate-600 dark:text-slate-300">{imageFileName}</span>
                        <button
                          type="button"
                          onClick={clearImage}
                          className="inline-flex items-center gap-1 text-red-600 hover:underline dark:text-red-400 shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t.imageRemove}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="image-notes" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {t.imageNotesLabel}
                  </label>
                  <input
                    id="image-notes"
                    type="text"
                    value={imageNotes}
                    onChange={(e) => setImageNotes(e.target.value)}
                    placeholder={t.imageNotesPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-[#060B14] dark:text-slate-100"
                  />
                </div>
              </>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start justify-between gap-3 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-900 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void executeAnalysis(mode)}
                  className="inline-flex items-center gap-1 font-semibold underline shrink-0"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{t.retryLabel}</span>
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t.analyzingLabel}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.submitAnalyze}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Results Workspace */}
        <div className="lg:col-span-7">
          {loading ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0C1424]">
              <Loader2 className="h-10 w-10 animate-spin text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <h2 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.loadingTitle}
              </h2>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t.loadingDesc}
              </p>
            </div>
          ) : activeReport ? (
            <div className="space-y-3">
              {activeDemo && (
                <div className="rounded-xl border border-cyan-300/60 bg-cyan-50 px-4 py-2.5 text-xs text-cyan-900 dark:border-cyan-500/30 dark:bg-cyan-950/30 dark:text-cyan-200 no-print">
                  {t.demoActiveBannerPrefix} <span className="font-semibold">{activeDemo.title}</span>{" "}
                  {t.demoActiveBannerSuffix}
                </div>
              )}
              <AnalysisReport
                result={activeReport}
                language={language}
                onInspectExtractedUrl={handleInspectExtractedUrl}
                onNotify={onNotify}
              />
            </div>
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 p-8 text-center dark:border-slate-800 dark:bg-[#0C1424]/50">
              <ShieldCheck className="h-10 w-10 text-slate-400 dark:text-slate-600" aria-hidden="true" />
              <h2 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">{t.readyTitle}</h2>
              <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">{t.readyDesc}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
