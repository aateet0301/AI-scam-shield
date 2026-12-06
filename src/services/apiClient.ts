import type { AppLanguage, ScamAnalysisResult } from "../types/scam";

async function postAnalysis<TResponse>(endpoint: string, body: unknown): Promise<TResponse> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const json = (await response.json().catch(() => ({}))) as { error?: string } & TResponse;
  if (!response.ok) {
    throw new Error(json.error || `Analysis request failed (HTTP ${response.status}).`);
  }
  return json;
}

export async function analyzeMessageApi(payload: {
  content: string;
  contextHint?: string;
  language: AppLanguage;
}): Promise<ScamAnalysisResult> {
  return postAnalysis<ScamAnalysisResult>("/api/analyze/message", payload);
}

export async function analyzeEmailApi(payload: {
  sender?: string;
  subject?: string;
  body: string;
  attachmentsMentioned?: string;
  language: AppLanguage;
}): Promise<ScamAnalysisResult> {
  return postAnalysis<ScamAnalysisResult>("/api/analyze/email", payload);
}

export async function analyzeUrlApi(payload: {
  url: string;
  context?: string;
  language: AppLanguage;
}): Promise<ScamAnalysisResult> {
  return postAnalysis<ScamAnalysisResult>("/api/analyze/url", payload);
}

export async function analyzeImageApi(payload: {
  imageBase64: string;
  mimeType: "image/png" | "image/jpeg" | "image/jpg";
  fileName?: string;
  notes?: string;
  language: AppLanguage;
}): Promise<ScamAnalysisResult> {
  return postAnalysis<ScamAnalysisResult>("/api/analyze/image", payload);
}

export async function fetchHealthApi(): Promise<{
  status: string;
  aiConfigured: boolean;
  safeBrowsingConfigured: boolean;
}> {
  const res = await fetch("/api/health");
  if (!res.ok) throw new Error("Health check failed");
  return res.json();
}
