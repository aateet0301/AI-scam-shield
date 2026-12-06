import {
  classifyRiskLevel,
  ScamAnalysisResultSchema,
  type AppLanguage,
  type QrDecodedPayload,
  type ScamAnalysisResult,
  type UrlDetails,
} from "../../shared/schemas.ts";
import { analyzeWithGemini } from "../ai/geminiService.ts";
import { detectPromptInjection } from "../security/promptInjection.ts";
import { tryDecodeQrFromImage, validateAndDecodeImageUpload } from "../security/qrDecoder.ts";
import { checkOptionalExternalReputation, extractArtifactsFromText, inspectUrlStructure } from "../security/urlInspector.ts";
import { buildSafeReplyTemplate, runRuleBasedAnalysis } from "./ruleBasedAnalyzer.ts";

function mergeDeterministicSafetyFloor(
  aiResult: ScamAnalysisResult,
  deterministic: ScamAnalysisResult
): ScamAnalysisResult {
  const mergedScore = Math.max(
    aiResult.riskScore,
    deterministic.promptInjectionDetected ? 65 : 0,
    deterministic.obfuscationDetected ? 45 : 0
  );
  const finalScore =
    deterministic.riskScore >= 75 && aiResult.riskScore < 50
      ? Math.round((deterministic.riskScore + aiResult.riskScore) / 2)
      : mergedScore;

  const existingNames = new Set(aiResult.detectedIndicators.map((i) => i.name.toLowerCase()));
  const extraIndicators = deterministic.detectedIndicators.filter(
    (ind) => !existingNames.has(ind.name.toLowerCase()) && (ind.severity === "CRITICAL" || ind.severity === "HIGH")
  );

  const level = classifyRiskLevel(finalScore);

  return {
    ...aiResult,
    riskScore: finalScore,
    riskLevel: level,
    detectedIndicators: [...aiResult.detectedIndicators, ...extraIndicators].slice(0, 12),
    promptInjectionDetected: deterministic.promptInjectionDetected || aiResult.promptInjectionDetected,
    obfuscationDetected: deterministic.obfuscationDetected || aiResult.obfuscationDetected,
    extractedArtifacts: aiResult.extractedArtifacts ?? deterministic.extractedArtifacts,
    safeReplyTemplate: aiResult.safeReplyTemplate ?? deterministic.safeReplyTemplate,
  };
}

export async function analyzeMessageWorkflow(params: {
  content: string;
  contextHint?: string;
  language?: AppLanguage;
}): Promise<ScamAnalysisResult> {
  const language: AppLanguage = params.language ?? "en";
  const combined = params.contextHint
    ? `Context: ${params.contextHint}\n\nMessage:\n${params.content}`
    : params.content;

  const fallback = runRuleBasedAnalysis({
    mode: "message",
    text: combined,
    language,
  });

  const aiOutcome = await analyzeWithGemini({
    mode: "message",
    language,
    textPayload: combined,
  });

  if (!aiOutcome.ok) {
    return ScamAnalysisResultSchema.parse({
      ...fallback,
      engineNote: aiOutcome.reason,
    });
  }

  const inj = detectPromptInjection(combined);
  const riskLevel = classifyRiskLevel(aiOutcome.data.riskScore);
  const aiResult: ScamAnalysisResult = {
    ...aiOutcome.data,
    mode: "message",
    riskLevel,
    safeReplyTemplate: buildSafeReplyTemplate(riskLevel, aiOutcome.data.scamCategory, language),
    extractedArtifacts: fallback.extractedArtifacts,
    promptInjectionDetected: inj.detected || undefined,
    obfuscationDetected: inj.hadZeroWidthObfuscation || undefined,
    engine: "gemini-ai",
    engineNote:
      language === "hi"
        ? "Gemini AI और निश्चित सुरक्षा नियमों के संयोजन द्वारा विश्लेषित।"
        : "Analyzed by Gemini AI combined with deterministic security heuristics.",
    analyzedAt: new Date().toISOString(),
  };

  return ScamAnalysisResultSchema.parse(mergeDeterministicSafetyFloor(aiResult, fallback));
}

export async function analyzeEmailWorkflow(params: {
  sender?: string;
  subject?: string;
  body: string;
  attachmentsMentioned?: string;
  language?: AppLanguage;
}): Promise<ScamAnalysisResult> {
  const language: AppLanguage = params.language ?? "en";
  const structuredText = [
    params.sender ? `Sender: ${params.sender}` : "",
    params.subject ? `Subject: ${params.subject}` : "",
    params.attachmentsMentioned ? `Attachments Mentioned: ${params.attachmentsMentioned}` : "",
    `Body:\n${params.body}`,
  ]
    .filter(Boolean)
    .join("\n");

  const fallback = runRuleBasedAnalysis({
    mode: "email",
    sender: params.sender,
    subject: params.subject,
    attachmentsMentioned: params.attachmentsMentioned,
    text: params.body,
    language,
  });

  const aiOutcome = await analyzeWithGemini({
    mode: "email",
    language,
    textPayload: structuredText,
  });

  if (!aiOutcome.ok) {
    return ScamAnalysisResultSchema.parse({
      ...fallback,
      engineNote: aiOutcome.reason,
    });
  }

  const inj = detectPromptInjection(structuredText);
  const riskLevel = classifyRiskLevel(aiOutcome.data.riskScore);
  const aiResult: ScamAnalysisResult = {
    ...aiOutcome.data,
    mode: "email",
    riskLevel,
    safeReplyTemplate: buildSafeReplyTemplate(riskLevel, aiOutcome.data.scamCategory, language),
    extractedArtifacts: fallback.extractedArtifacts,
    promptInjectionDetected: inj.detected || undefined,
    obfuscationDetected: inj.hadZeroWidthObfuscation || undefined,
    engine: "gemini-ai",
    engineNote:
      language === "hi"
        ? "Gemini AI तथा प्रेषक-डोमेन और अटैचमेंट सुरक्षा नियमों द्वारा विश्लेषित।"
        : "Analyzed by Gemini AI combined with sender-domain & attachment heuristics.",
    analyzedAt: new Date().toISOString(),
  };

  return ScamAnalysisResultSchema.parse(mergeDeterministicSafetyFloor(aiResult, fallback));
}

export async function analyzeUrlWorkflow(params: {
  url: string;
  context?: string;
  language?: AppLanguage;
}): Promise<ScamAnalysisResult> {
  const language: AppLanguage = params.language ?? "en";
  const structural = inspectUrlStructure(params.url);

  if (!structural.valid && !structural.dangerousScheme) {
    throw new Error(structural.parseError ?? "Invalid URL format.");
  }

  let urlDetails: UrlDetails | undefined = structural.details;
  const extraThreatIndicators = [...structural.indicators];
  let reputationBonus = 0;

  if (urlDetails) {
    const rep = await checkOptionalExternalReputation(urlDetails);
    urlDetails = {
      ...urlDetails,
      externalReputationStatus: rep.status,
      externalReputationNotes: rep.notes,
    };
    if (rep.status === "checked_flagged") {
      reputationBonus = 50;
      extraThreatIndicators.unshift({
        name: "External Threat-Intelligence Match",
        severity: "CRITICAL",
        evidence: rep.flaggedThreats.join(", "),
        explanation: "The external Safe Browsing feed actively lists this URL for malware or social engineering.",
      });
    }
  }

  const fallback = runRuleBasedAnalysis({
    mode: "url",
    url: params.url,
    text: params.context ?? "",
    language,
  });

  if (urlDetails) {
    fallback.urlDetails = urlDetails;
  }
  if (reputationBonus > 0) {
    fallback.riskScore = Math.min(99, Math.max(fallback.riskScore, 88));
    fallback.riskLevel = classifyRiskLevel(fallback.riskScore);
    fallback.detectedIndicators = [...extraThreatIndicators, ...fallback.detectedIndicators].slice(0, 12);
  }

  const aiOutcome = await analyzeWithGemini({
    mode: "url",
    language,
    textPayload: params.context ? `URL: ${params.url}\nContext: ${params.context}` : `URL: ${params.url}`,
    urlDetails,
  });

  if (!aiOutcome.ok) {
    return ScamAnalysisResultSchema.parse({
      ...fallback,
      engineNote: aiOutcome.reason,
    });
  }

  const combinedScore = Math.max(
    aiOutcome.data.riskScore,
    structural.dangerousScheme ? 85 : 0,
    reputationBonus > 0 ? 90 : 0,
    structural.details?.lookalikeTarget ? 72 : 0
  );

  const inj = detectPromptInjection(`${params.url} ${params.context ?? ""}`);
  const riskLevel = classifyRiskLevel(combinedScore);
  const aiResult: ScamAnalysisResult = {
    ...aiOutcome.data,
    mode: "url",
    riskScore: combinedScore,
    riskLevel,
    safeReplyTemplate: buildSafeReplyTemplate(riskLevel, aiOutcome.data.scamCategory, language),
    urlDetails,
    promptInjectionDetected: inj.detected || undefined,
    obfuscationDetected: inj.hadZeroWidthObfuscation || undefined,
    engine: "gemini-ai",
    engineNote:
      urlDetails?.externalReputationStatus === "checked_clean" || urlDetails?.externalReputationStatus === "checked_flagged"
        ? language === "hi"
          ? "Gemini AI, स्थानीय SSRF-सुरक्षित URL नियमों और बाहरी प्रतिष्ठा जांच द्वारा विश्लेषित।"
          : "Analyzed by Gemini AI, local SSRF-safe URL heuristics, and external reputation provider."
        : language === "hi"
          ? "Gemini AI और स्थानीय SSRF-सुरक्षित संरचनात्मक URL नियमों द्वारा विश्लेषित (लिंक को कभी खोला नहीं गया)।"
          : "Analyzed by Gemini AI and local SSRF-safe structural URL heuristics (destination was never fetched).",
    analyzedAt: new Date().toISOString(),
  };

  return ScamAnalysisResultSchema.parse(mergeDeterministicSafetyFloor(aiResult, fallback));
}

export async function analyzeImageWorkflow(params: {
  imageBase64: string;
  mimeType: "image/png" | "image/jpeg" | "image/jpg";
  notes?: string;
  language?: AppLanguage;
}): Promise<ScamAnalysisResult> {
  const language: AppLanguage = params.language ?? "en";
  const verified = validateAndDecodeImageUpload(params.imageBase64, params.mimeType);
  const qrPayloads: QrDecodedPayload[] = tryDecodeQrFromImage(verified.buffer, verified.detectedMime);

  const cleanBase64 = verified.buffer.toString("base64");

  const fallback = runRuleBasedAnalysis({
    mode: "image",
    text: params.notes ?? "",
    qrPayloads,
    language,
  });

  const aiOutcome = await analyzeWithGemini({
    mode: "image",
    language,
    textPayload: params.notes
      ? `User notes about screenshot: ${params.notes}`
      : "Inspect this uploaded screenshot for phishing, fake payment requests, QR scams, fake offers, or impersonation.",
    qrPayloads,
    image: {
      base64: cleanBase64,
      mimeType: verified.detectedMime,
    },
  });

  if (!aiOutcome.ok) {
    return ScamAnalysisResultSchema.parse({
      ...fallback,
      qrDecodedPayloads: qrPayloads.length > 0 ? qrPayloads : undefined,
      engineNote: aiOutcome.reason,
    });
  }

  const qrBoost = qrPayloads.some((q) => q.type === "upi") ? 65 : 0;
  const finalScore = Math.max(aiOutcome.data.riskScore, qrBoost);
  const inj = detectPromptInjection(`${params.notes ?? ""} ${aiOutcome.data.extractedText ?? ""}`);
  const extractedArtifacts = extractArtifactsFromText(`${params.notes ?? ""}\n${aiOutcome.data.extractedText ?? ""}`);
  const hasArtifacts =
    extractedArtifacts.urls.length > 0 ||
    extractedArtifacts.upiIds.length > 0 ||
    extractedArtifacts.phoneNumbers.length > 0;
  const riskLevel = classifyRiskLevel(finalScore);

  const aiResult: ScamAnalysisResult = {
    ...aiOutcome.data,
    mode: "image",
    riskScore: finalScore,
    riskLevel,
    safeReplyTemplate: buildSafeReplyTemplate(riskLevel, aiOutcome.data.scamCategory, language),
    extractedArtifacts: hasArtifacts ? extractedArtifacts : undefined,
    qrDecodedPayloads: qrPayloads.length > 0 ? qrPayloads : undefined,
    promptInjectionDetected: inj.detected || undefined,
    obfuscationDetected: inj.hadZeroWidthObfuscation || undefined,
    engine: "gemini-ai",
    engineNote:
      qrPayloads.length > 0
        ? language === "hi"
          ? "Gemini मल्टीमोडल विज़न और स्थानीय QR कोड जांच द्वारा विश्लेषित।"
          : "Analyzed by Gemini multimodal vision + local QR payload inspection."
        : language === "hi"
          ? "Gemini मल्टीमोडल विज़न द्वारा विश्लेषित।"
          : "Analyzed by Gemini multimodal vision.",
    analyzedAt: new Date().toISOString(),
  };

  return ScamAnalysisResultSchema.parse(mergeDeterministicSafetyFloor(aiResult, fallback));
}
