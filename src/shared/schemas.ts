import { z } from "zod";

export const AnalysisModeSchema = z.enum(["message", "email", "url", "image"]);
export type AnalysisMode = z.infer<typeof AnalysisModeSchema>;

export const RiskLevelSchema = z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]);
export type RiskLevel = z.infer<typeof RiskLevelSchema>;

export const ConfidenceLevelSchema = z.enum(["LOW", "MEDIUM", "HIGH"]);
export type ConfidenceLevel = z.infer<typeof ConfidenceLevelSchema>;

export const IndicatorSeveritySchema = z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]);
export type IndicatorSeverity = z.infer<typeof IndicatorSeveritySchema>;

export const LanguageSchema = z.enum(["en", "hi"]).default("en");
export type AppLanguage = z.infer<typeof LanguageSchema>;

export const DetectedIndicatorSchema = z.object({
  name: z.string().min(1).max(140),
  severity: IndicatorSeveritySchema,
  evidence: z.string().min(1).max(500),
  explanation: z.string().min(1).max(600),
});
export type DetectedIndicator = z.infer<typeof DetectedIndicatorSchema>;

export const RiskBreakdownItemSchema = z.object({
  factor: z.string().min(1).max(100),
  weight: z.number().int().min(0).max(100),
  status: z.enum(["flagged", "clear", "uncertain"]),
});
export type RiskBreakdownItem = z.infer<typeof RiskBreakdownItemSchema>;

export const QrDecodedPayloadSchema = z.object({
  raw: z.string().max(1500),
  type: z.enum(["url", "upi", "text"]),
  warnings: z.array(z.string().max(300)),
});
export type QrDecodedPayload = z.infer<typeof QrDecodedPayloadSchema>;

export const ExtractedArtifactsSchema = z.object({
  urls: z.array(z.object({ raw: z.string().max(500), defanged: z.string().max(550) })).max(10),
  upiIds: z.array(z.string().max(120)).max(10),
  phoneNumbers: z.array(z.string().max(40)).max(10),
});
export type ExtractedArtifacts = z.infer<typeof ExtractedArtifactsSchema>;

export const UrlDetailsSchema = z.object({
  normalizedUrl: z.string(),
  protocol: z.string(),
  hostname: z.string(),
  subdomainPart: z.string(),
  registrableDomain: z.string(),
  port: z.string(),
  path: z.string(),
  queryKeys: z.array(z.string()),
  isIpAddress: z.boolean(),
  isPrivateOrLocal: z.boolean(),
  isShortener: z.boolean(),
  hasPunycode: z.boolean(),
  hasSuspiciousTld: z.boolean(),
  lookalikeTarget: z.string().nullable(),
  externalReputationStatus: z.enum([
    "not_configured",
    "checked_clean",
    "checked_flagged",
    "check_failed",
  ]),
  externalReputationNotes: z.string(),
});
export type UrlDetails = z.infer<typeof UrlDetailsSchema>;

export const ScamAnalysisResultSchema = z.object({
  mode: AnalysisModeSchema,
  riskScore: z.number().int().min(0).max(100),
  riskLevel: RiskLevelSchema,
  confidence: ConfidenceLevelSchema,
  confidenceExplanation: z.string().min(1).max(600),
  summary: z.string().min(1).max(1200),
  scamCategory: z.array(z.string().min(1).max(80)).min(1).max(6),
  detectedIndicators: z.array(DetectedIndicatorSchema).max(15),
  riskBreakdown: z.array(RiskBreakdownItemSchema).min(3).max(8),
  recommendations: z.array(z.string().min(1).max(300)).min(1).max(10),
  safeActions: z.array(z.string().min(1).max(300)).min(1).max(10),
  limitations: z.array(z.string().min(1).max(350)).min(1).max(6),
  safeReplyTemplate: z.string().max(500).optional(),
  extractedText: z.string().max(6000).optional(),
  extractedArtifacts: ExtractedArtifactsSchema.optional(),
  qrDecodedPayloads: z.array(QrDecodedPayloadSchema).optional(),
  urlDetails: UrlDetailsSchema.optional(),
  promptInjectionDetected: z.boolean().optional(),
  obfuscationDetected: z.boolean().optional(),
  engine: z.enum(["gemini-ai", "rule-based-fallback"]),
  engineNote: z.string().min(1).max(400),
  analyzedAt: z.string(),
});
export type ScamAnalysisResult = z.infer<typeof ScamAnalysisResultSchema>;

// Strict Request Validation Schemas (.strict() rejects unexpected fields)
export const MessageAnalysisRequestSchema = z
  .object({
    content: z
      .string()
      .trim()
      .min(10, "Please enter at least 10 characters of the suspicious message.")
      .max(8000, "Message exceeds the 8,000-character safety limit."),
    contextHint: z.string().trim().max(200).optional(),
    language: LanguageSchema.optional(),
  })
  .strict();

export const EmailAnalysisRequestSchema = z
  .object({
    sender: z.string().trim().max(240).optional(),
    subject: z.string().trim().max(300).optional(),
    body: z
      .string()
      .trim()
      .min(10, "Please paste at least 10 characters of the email content.")
      .max(12000, "Email content exceeds the 12,000-character safety limit."),
    attachmentsMentioned: z.string().trim().max(500).optional(),
    language: LanguageSchema.optional(),
  })
  .strict();

export const UrlAnalysisRequestSchema = z
  .object({
    url: z
      .string()
      .trim()
      .min(4, "Please enter a valid URL or domain name.")
      .max(2048, "URL exceeds the 2,048-character maximum length."),
    context: z.string().trim().max(500).optional(),
    language: LanguageSchema.optional(),
  })
  .strict();

export const ImageAnalysisRequestSchema = z
  .object({
    imageBase64: z
      .string()
      .min(32, "Uploaded image data appears empty or invalid.")
      .max(7_000_000, "Uploaded image exceeds the 5 MB binary size limit."),
    mimeType: z.enum(["image/png", "image/jpeg", "image/jpg"]),
    fileName: z.string().trim().max(255).optional(),
    notes: z.string().trim().max(500).optional(),
    language: LanguageSchema.optional(),
  })
  .strict();

export function classifyRiskLevel(score: number): RiskLevel {
  if (score >= 80) return "CRITICAL";
  if (score >= 50) return "HIGH";
  if (score >= 25) return "MEDIUM";
  return "LOW";
}
