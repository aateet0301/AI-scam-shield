import type {
  AnalysisMode,
  AppLanguage,
  DetectedIndicator,
  ExtractedArtifacts,
  QrDecodedPayload,
  RiskBreakdownItem,
  RiskLevel,
  ScamAnalysisResult,
  UrlDetails,
} from "../shared/schemas";

export type {
  AnalysisMode,
  AppLanguage,
  DetectedIndicator,
  ExtractedArtifacts,
  QrDecodedPayload,
  RiskBreakdownItem,
  RiskLevel,
  ScamAnalysisResult,
  UrlDetails,
};

export type AppView = "home" | "analyzer" | "dashboard" | "education";

export interface HistoryEntry {
  id: string;
  mode: AnalysisMode;
  previewLabel: string;
  result: ScamAnalysisResult;
  createdAt: string;
  isDemo?: boolean;
}

export interface DemoScenario {
  id: string;
  title: string;
  shortLabel: string;
  mode: AnalysisMode;
  expectedNature: string;
  payload: {
    content?: string;
    contextHint?: string;
    sender?: string;
    subject?: string;
    body?: string;
    attachmentsMentioned?: string;
    url?: string;
    context?: string;
  };
}

export interface ScamEducationTopic {
  id: string;
  title: string;
  category: string;
  summary: string;
  whatItIs: string;
  howItWorks: string[];
  warningSigns: string[];
  example: string;
  howToStaySafe: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
