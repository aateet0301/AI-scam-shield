import type { AppLanguage } from "../types/scam";

export interface TranslationDictionary {
  brand: string;
  navHome: string;
  navAnalyzer: string;
  navDashboard: string;
  navEducation: string;
  ctaAnalyze: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  switchToHindi: string;
  switchToEnglish: string;
  switchLangShort: string;
  lightMode: string;
  darkMode: string;
  lightModeLabel: string;
  darkModeLabel: string;
  dismissToast: string;

  // Hero & Landing
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroDescription: string;
  heroSecondaryCta: string;
  heroTags: [string, string, string];
  shieldModesValue: string;
  shieldModesLabel: string;
  shieldScoreLabel: string;
  shieldSafeValue: string;
  shieldSafeLabel: string;

  howItWorksTitle: string;
  howItWorksSubtitle: string;
  steps: Array<{ step: string; title: string; desc: string }>;

  modulesTitle: string;
  modulesSubtitle: string;
  browseGuides: string;
  modules: Array<{
    mode: "message" | "email" | "url" | "image";
    badge: string;
    title: string;
    desc: string;
    cta: string;
  }>;

  useCasesTitle: string;
  useCasesSubtitle: string;
  useCasesAudiences: Array<{ title: string; desc: string }>;
  scamCategoryChips: string[];

  securityEyebrow: string;
  securityTitle: string;
  securityDesc: string;
  scopeNoticeTitle: string;
  disclaimerBanner: string;

  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;

  // Footer
  footerTagline: string;

  // Analyzer Workspace
  analyzerTitle: string;
  analyzerSubtitle: string;
  modeMessage: string;
  modeEmail: string;
  modeUrl: string;
  modeImage: string;
  submitAnalyze: string;
  analyzingLabel: string;
  demoBannerTitle: string;
  demoBannerHint: string;
  demoChipPrefix: string;
  demoActiveBannerPrefix: string;
  demoActiveBannerSuffix: string;
  analysisModesAria: string;

  msgLabel: string;
  msgPlaceholder: string;
  minCharsLabel: string;
  msgContextLabel: string;
  msgContextPlaceholder: string;

  emailSenderLabel: string;
  emailSenderPlaceholder: string;
  emailAttachmentsLabel: string;
  emailAttachmentsPlaceholder: string;
  emailSubjectLabel: string;
  emailSubjectPlaceholder: string;
  emailBodyLabel: string;
  emailBodyPlaceholder: string;

  urlLabel: string;
  urlPlaceholder: string;
  urlSafetyGuarantee: string;
  urlContextLabel: string;
  urlContextPlaceholder: string;

  imageLabel: string;
  imageDropTitle: string;
  imageDropSubtitle: string;
  imageRemove: string;
  imageNotesLabel: string;
  imageNotesPlaceholder: string;
  retryLabel: string;

  loadingTitle: string;
  loadingDesc: string;
  readyTitle: string;
  readyDesc: string;

  errUnsupportedImage: string;
  errImageTooLarge: string;
  errImageRead: string;
  errMinMsg: string;
  errMinEmail: string;
  errInvalidUrl: string;
  errUploadFirst: string;
  errGenericAnalyze: string;
  errUrlInspect: string;
  extractedUrlContext: string;
  toastDemoDone: string;
  toastAnalysisDone: string;
  toastUrlXrayDone: string;

  // Risk & Analysis Report
  riskLevels: {
    LOW: string;
    MEDIUM: string;
    HIGH: string;
    CRITICAL: string;
  };
  riskBadgeSuffix: string;
  riskFactorBreakdown: string;
  factorStatuses: {
    flagged: string;
    uncertain: string;
    clear: string;
  };
  reportSuffix: string;
  engineGeminiLabel: string;
  engineFallbackLabel: string;
  reportTitle: string;
  copyReport: string;
  copiedLabel: string;
  exportJson: string;
  savePdf: string;
  toastReportCopied: string;
  toastCopyFailed: string;
  toastReplyCopied: string;
  toastClipboardUnavailable: string;
  toastPacketCopied: string;
  toastJsonDownloaded: string;

  promptInjectionTitle: string;
  promptInjectionDesc: string;
  obfuscationTitle: string;
  obfuscationDesc: string;

  assessmentSummary: string;
  categoriesLabel: string;
  confidenceLabel: string;

  urlAnatomyTitle: string;
  urlAnatomyHint: string;
  urlProtocol: string;
  urlSubdomain: string;
  urlOwnerDomain: string;
  urlPathQuery: string;
  urlDeceptionPrefix: string;
  urlDeceptionMid: string;
  urlDeceptionSuffix: string;

  tableHostname: string;
  tableProtocolPort: string;
  tablePortWord: string;
  tableHeuristicSignals: string;
  tableNoAnomalies: string;
  tableExternalRep: string;
  sigLookalike: string;
  sigShortener: string;
  sigSuspiciousTld: string;
  sigPunycode: string;
  sigDirectIp: string;
  sigPrivateIp: string;
  repStatuses: {
    not_configured: string;
    checked_clean: string;
    checked_flagged: string;
    check_failed: string;
  };

  extractedArtifactsTitle: string;
  extractedArtifactsDesc: string;
  inspectUrlXray: string;
  upiHandlesLabel: string;
  phoneNumbersLabel: string;

  detectedIndicatorsTitle: string;
  noIndicatorsText: string;
  severitySuffix: string;
  evidencePrefix: string;

  decodedQrTitle: string;
  extractedTextTitle: string;

  safeBoundaryReplyTitle: string;
  copyShort: string;
  incidentPacketTitle: string;
  copyPacket: string;
  incidentPacketDesc: string;

  immediateActionsTitle: string;
  preventionAdviceTitle: string;
  defenseTraceTitle: string;
  defenseTraceItems: {
    boundary: string;
    unicodeLabel: string;
    unicodeFlagged: string;
    unicodeClean: string;
    promptGuardLabel: string;
    promptGuardFlagged: string;
    promptGuardClean: string;
    ssrf: string;
    zod: string;
  };
  limitationsTitle: string;

  // Dashboard
  dashboardTitle: string;
  dashboardSubtitle: string;
  localHistoryLabel: string;
  historyOn: string;
  historyPaused: string;
  quickAnalyze: string;
  kpiStoredTitle: string;
  kpiStoredSub: string;
  kpiHighTitle: string;
  kpiHighSub: string;
  kpiAvgTitle: string;
  kpiAvgSub: string;
  kpiTopTitle: string;
  kpiTopEmpty: string;
  kpiTopEmptySub: string;
  kpiOccurrenceSuffix: string;
  riskDistTitle: string;
  riskDistEmpty: string;
  catDistTitle: string;
  catDistEmpty: string;
  checklistTitle: string;
  checklistItems: string[];
  recentAnalysesTitle: string;
  recentAnalysesNote: string;
  searchHistoryPlaceholder: string;
  allRisks: string;
  allTypes: string;
  riskShortLabels: {
    CRITICAL: string;
    HIGH: string;
    MEDIUM: string;
    LOW: string;
  };
  clearAll: string;
  confirmDeleteAll: string;
  cancelLabel: string;
  noStoredTitle: string;
  noStoredSub: string;
  runFirstAnalysis: string;
  noMatchingHistory: string;
  demoBadge: string;
  viewReport: string;
  deleteReportAria: string;
  closeReport: string;
  toastClearedAll: string;
  toastDeletedOne: string;

  // Education Center
  educationTitle: string;
  educationSubtitle: string;
  searchPlaybooksPlaceholder: string;
  noPlaybooksMatch: string;
  readPlaybookCta: string;
  quizBadge: string;
  quizTitle: string;
  scoreLabel: string;
  retakeLabel: string;
  explanationLabel: string;
  answeredOfPrefix: string;
  answeredOfMid: string;
  answeredOfSuffix: string;
  checkAnswersCta: string;
  modalWhatItIs: string;
  modalHowItWorks: string;
  modalWarningSigns: string;
  modalExample: string;
  modalHowToStaySafe: string;
  closeTopicAria: string;
}

export const TRANSLATIONS: Record<AppLanguage, TranslationDictionary> = {
  en: {
    brand: "AI Scam Shield",
    navHome: "Overview",
    navAnalyzer: "Analyzer",
    navDashboard: "Dashboard",
    navEducation: "Education",
    ctaAnalyze: "Analyze Now",
    openMenuLabel: "Open navigation menu",
    closeMenuLabel: "Close navigation menu",
    switchToHindi: "English (Switch to हिंदी)",
    switchToEnglish: "हिंदी (Switch to English)",
    switchLangShort: "EN / हिं",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    lightModeLabel: "Light",
    darkModeLabel: "Dark",
    dismissToast: "Dismiss notification",

    heroEyebrow: "Evidence-Based Digital Scam Protection",
    heroHeadline: "Think Before You Click.",
    heroSubheadline: "Detect. Explain. Prevent Digital Scams with AI.",
    heroDescription:
      "Paste a suspicious SMS, WhatsApp forward, email, website URL, or screenshot. AI Scam Shield extracts concrete red flags, explains the manipulation tactics in plain language, and gives you immediate safe next steps.",
    heroSecondaryCta: "Explore Protection",
    heroTags: [
      "Server-Side Gemini AI + Heuristic Engine",
      "QR Payload Decoding",
      "Private Browser History",
    ],
    shieldModesValue: "4 Modes",
    shieldModesLabel: "Text · Mail · URL · Img",
    shieldScoreLabel: "Indicative Scoring",
    shieldSafeValue: "SSRF-Safe",
    shieldSafeLabel: "Zero Remote Fetch",

    howItWorksTitle: "How AI Scam Shield Works",
    howItWorksSubtitle:
      "Every submission passes through isolated validation, structural threat inspection, and explainable risk scoring.",
    steps: [
      {
        step: "01. Submit Content Safely",
        title: "Four Real-World Input Modes",
        desc: "Inspect SMS/WhatsApp texts, full email headers and body, web URLs, or uploaded PNG/JPEG screenshots. Untrusted inputs are fenced against prompt injection.",
      },
      {
        step: "02. Dual-Layer Threat Analysis",
        title: "AI Reasoning + Deterministic Rules",
        desc: "Gemini AI evaluates social-engineering intent and screenshot text while server-side heuristics inspect lookalike domains, QR codes, and OTP traps—with full rule fallback if AI is unavailable.",
      },
      {
        step: "03. Explainable Action Plan",
        title: "Evidence First, Not Black-Box Labels",
        desc: "Receive an indicative 0–100 risk score, exact quoted evidence, why each tactic is dangerous, confidence limitations, and immediate protective actions.",
      },
    ],

    modulesTitle: "Specialized Protection Modules",
    modulesSubtitle: "Choose an inspection workflow tailored to where the suspicious message reached you.",
    browseGuides: "Browse 12 Scam Guides →",
    modules: [
      {
        mode: "message",
        badge: "SMS · WhatsApp · Chat",
        title: "Message & Social Engineering Analyzer",
        desc: "Detects urgency coercion, OTP/PIN harvesting, advance-fee job offers, guaranteed-return crypto pitches, and embedded shortened URLs.",
        cta: "Open Message Analyzer →",
      },
      {
        mode: "email",
        badge: "Sender · Subject · Attachments",
        title: "Email Phishing Inspector",
        desc: "Cross-checks claimed brand authority against consumer webmail domains, flags risky attachment extensions (.html, .zip, .exe), and reviews embedded links.",
        cta: "Open Email Inspector →",
      },
      {
        mode: "url",
        badge: "SSRF-Safe · Zero Fetch",
        title: "URL & Lookalike Domain Scanner",
        desc: "Inspects typosquatted brands, Punycode characters, raw IP hostnames, URL shorteners, and deceptive subdomains without ever visiting the suspicious site.",
        cta: "Open URL Scanner →",
      },
      {
        mode: "image",
        badge: "PNG · JPEG · QR Decoder",
        title: "Multimodal Screenshot & QR Analyzer",
        desc: "Extracts text from chat or payment screenshots using Gemini vision and automatically decodes embedded UPI or web QR codes with magic-byte validation.",
        cta: "Open Screenshot Analyzer →",
      },
    ],

    useCasesTitle: "Threats & Everyday Use Cases",
    useCasesSubtitle:
      "Built for students evaluating job offers, families spotting UPI and KYC frauds, and professionals checking suspicious invoices before clicking.",
    useCasesAudiences: [
      {
        title: "Students & Job Seekers",
        desc: "Spot fake internship offer letters, Telegram task scams, and registration-fee traps before paying.",
      },
      {
        title: "Everyday Banking & Marketplace Users",
        desc: "Decode incoming UPI QR screenshots and verify urgent KYC or electricity-cutoff texts safely.",
      },
    ],
    scamCategoryChips: [
      "Phishing Emails",
      "UPI Collect & QR Scams",
      "OTP Hijacking",
      "Fake Job Offers",
      "Crypto & ROI Fraud",
      "Lottery & Prize Traps",
      "Fake Customer Support",
      "KYC / PAN Phishing",
      "Digital Arrest Extortion",
      "Clone Shopping Sites",
      "Remote Access Scams",
      "Boss / Friend Spoofing",
    ],

    securityEyebrow: "Privacy & Security Architecture",
    securityTitle: "Designed to Inspect Threats Without Creating New Risks",
    securityDesc:
      "All API credentials remain strictly on the server. Uploaded files are validated by magic bytes and never executed. Submitted text is wrapped in untrusted data delimiters to resist prompt injection, and arbitrary URLs are never visited from our backend.",
    scopeNoticeTitle: "Important Scope Notice",
    disclaimerBanner:
      "Indicative Assistance Only: Risk scores highlight potential warning signs and are not legal proof of fraud or a guarantee of safety. Never a substitute for official fraud investigation.",

    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "Does AI Scam Shield guarantee that a message or link is 100% safe?",
        a: "No automated tool can guarantee absolute safety. AI Scam Shield provides an indicative 0–100 risk assessment and explains detected evidence. Even if a scan scores LOW RISK, you should verify unexpected requests through an official contact you look up yourself.",
      },
      {
        q: "Do you fetch or open suspicious URLs from your backend server?",
        a: "No. To protect both users and infrastructure from SSRF, malware redirects, and tracking pixels, URL analysis parses structure locally—checking HTTPS usage, Punycode homoglyphs, lookalike brand typos, IP hostnames, and risky path patterns—without contacting the target server.",
      },
      {
        q: "Where is my analysis history stored?",
        a: "Analysis history is stored privately in your own browser's local storage. You can pause saving, delete individual reports, or wipe all local history at any time from the Dashboard.",
      },
      {
        q: "What happens if the Gemini AI service is unreachable or rate-limited?",
        a: "AI Scam Shield automatically activates its deterministic rule-based cybersecurity engine and clearly labels the report as Rule-Based Fallback so you still receive structural inspection and safety guidance without pretending AI ran it.",
      },
    ],

    footerTagline: "AI Scam Shield · Built for HACK2SKILL Prompt Wars · Browser-local privacy by default",

    analyzerTitle: "AI Scam Analyzer",
    analyzerSubtitle:
      "Inspect suspicious messages, emails, URLs, and screenshots with evidence-backed risk scoring and plain-language guidance.",
    modeMessage: "Message",
    modeEmail: "Email",
    modeUrl: "URL",
    modeImage: "Screenshot",
    submitAnalyze: "Run Security Analysis",
    analyzingLabel: "Inspecting indicators...",
    demoBannerTitle: "Interactive Demonstration Scenarios",
    demoBannerHint: "Click any example to load and run a real live backend scan",
    demoChipPrefix: "Demo:",
    demoActiveBannerPrefix: "Demonstration Scenario Active:",
    demoActiveBannerSuffix: "(executed via live backend API)",
    analysisModesAria: "Analysis modes",

    msgLabel: "Suspicious SMS, WhatsApp, or Chat Text",
    msgPlaceholder:
      "Paste the full message text here (e.g., urgent bank KYC alert, job offer, lottery notice, or payment request)...",
    minCharsLabel: "Minimum 10 characters",
    msgContextLabel: "Where did you receive it? (Optional)",
    msgContextPlaceholder: "e.g., WhatsApp from unknown number, SMS short code",

    emailSenderLabel: "Sender Name & Address",
    emailSenderPlaceholder: "e.g., Support <help@gmail.com>",
    emailAttachmentsLabel: "Attachments Mentioned",
    emailAttachmentsPlaceholder: "e.g., Invoice_Form.html, Offer.zip",
    emailSubjectLabel: "Email Subject Line",
    emailSubjectPlaceholder: "e.g., Urgent: Verify your billing details within 24 hours",
    emailBodyLabel: "Email Body Content",
    emailBodyPlaceholder: "Paste the email text and any links included inside...",

    urlLabel: "Suspicious Website URL or Shortened Link",
    urlPlaceholder: "e.g., http://paypa1-verify.xyz/login",
    urlSafetyGuarantee:
      "Safety guarantee: our server inspects URL structure locally without ever visiting or opening the link.",
    urlContextLabel: "How did you encounter this link? (Optional)",
    urlContextPlaceholder: "e.g., Sent inside a courier delivery SMS",

    imageLabel: "Upload Screenshot (PNG, JPG, JPEG · max 5 MB)",
    imageDropTitle: "Click to choose screenshot",
    imageDropSubtitle: "Supports chat screenshots, fake payment receipts, and QR code images",
    imageRemove: "Remove",
    imageNotesLabel: "Additional Notes (Optional)",
    imageNotesPlaceholder: "e.g., Seller asked me to scan this QR to receive refund",
    retryLabel: "Retry",

    loadingTitle: "Running Multi-Layer Threat Inspection",
    loadingDesc:
      "Checking social-engineering urgency, credential/OTP lures, domain lookalike patterns, and validating structured evidence...",
    readyTitle: "Ready for Inspection",
    readyDesc:
      "Submit a message, email, URL, or screenshot on the left—or click any demonstration scenario above—to generate a full evidence-backed risk report.",

    errUnsupportedImage: "Unsupported file type. Please upload a PNG, JPG, or JPEG screenshot.",
    errImageTooLarge: "Screenshot exceeds the 5 MB file size limit.",
    errImageRead: "Could not read the selected image file.",
    errMinMsg: "Please enter at least 10 characters of message text to analyze.",
    errMinEmail: "Please paste at least 10 characters of the email body.",
    errInvalidUrl: "Please enter a valid URL or domain name.",
    errUploadFirst: "Please upload a PNG or JPEG screenshot first.",
    errGenericAnalyze: "Analysis failed. Please try again.",
    errUrlInspect: "URL inspection failed.",
    extractedUrlContext: "Link extracted from previously scanned content",
    toastDemoDone: "Demo scan complete",
    toastAnalysisDone: "Analysis complete",
    toastUrlXrayDone: "URL X-Ray complete",

    riskLevels: {
      LOW: "LOW RISK",
      MEDIUM: "MEDIUM RISK",
      HIGH: "HIGH RISK",
      CRITICAL: "CRITICAL RISK",
    },
    riskBadgeSuffix: "RISK",
    riskFactorBreakdown: "Risk Factor Breakdown",
    factorStatuses: {
      flagged: "Flagged",
      uncertain: "Review",
      clear: "Clear",
    },
    reportSuffix: "REPORT",
    engineGeminiLabel: "Gemini AI + Heuristics",
    engineFallbackLabel: "Rule-Based Fallback",
    reportTitle: "Threat Assessment & Evidence Breakdown",
    copyReport: "Copy Report",
    copiedLabel: "Copied",
    exportJson: "Export JSON",
    savePdf: "Save PDF",
    toastReportCopied: "Analysis report copied to clipboard.",
    toastCopyFailed: "Could not copy automatically. Use Export JSON or Save PDF.",
    toastReplyCopied: "Safe boundary reply copied.",
    toastClipboardUnavailable: "Clipboard unavailable.",
    toastPacketCopied: "Defanged incident packet copied for reporting.",
    toastJsonDownloaded: "Downloaded structured JSON report.",

    promptInjectionTitle: "Prompt Injection Manipulation Attempt Neutralized",
    promptInjectionDesc:
      "This submission contained embedded text attempting to override safety rules or force a low risk score. AI Scam Shield isolated the content as untrusted evidence and enforced deterministic safety floors.",
    obfuscationTitle: "Hidden Unicode Obfuscation Scrubbed",
    obfuscationDesc:
      "Invisible zero-width or directional control characters were stripped before inspection to prevent keyword-evasion tricks.",

    assessmentSummary: "Assessment Summary",
    categoriesLabel: "Categories:",
    confidenceLabel: "Confidence:",

    urlAnatomyTitle: "URL Anatomy X-Ray (Who Actually Controls This Link)",
    urlAnatomyHint: "Read right-to-left before the first “/”",
    urlProtocol: "Protocol",
    urlSubdomain: "Subdomain Label",
    urlOwnerDomain: "True Owner Domain",
    urlPathQuery: "Path & Query Parameters",
    urlDeceptionPrefix: "Deception spotlight: “",
    urlDeceptionMid: "” is only a subdomain prefix—the actual website owner is",
    urlDeceptionSuffix: ", not the trusted brand.",

    tableHostname: "Hostname",
    tableProtocolPort: "Protocol / Port",
    tablePortWord: "port",
    tableHeuristicSignals: "Heuristic Signals",
    tableNoAnomalies: "No structural domain anomalies detected",
    tableExternalRep: "External Reputation",
    sigLookalike: "Lookalike",
    sigShortener: "URL Shortener",
    sigSuspiciousTld: "High-Abuse TLD",
    sigPunycode: "Punycode / Non-ASCII",
    sigDirectIp: "Direct IP Host",
    sigPrivateIp: "Private/Local IP",
    repStatuses: {
      not_configured: "NOT CONFIGURED",
      checked_clean: "CHECKED CLEAN",
      checked_flagged: "CHECKED FLAGGED",
      check_failed: "CHECK FAILED",
    },

    extractedArtifactsTitle: "Extracted Artifacts (Safely Defanged)",
    extractedArtifactsDesc: "Links are automatically defanged so they cannot be clicked accidentally.",
    inspectUrlXray: "Inspect in URL X-Ray →",
    upiHandlesLabel: "UPI Handles:",
    phoneNumbersLabel: "Phone Numbers:",

    detectedIndicatorsTitle: "Detected Suspicious Indicators",
    noIndicatorsText:
      "No common scam indicators were triggered in this content. Still verify unfamiliar senders before clicking or sharing data.",
    severitySuffix: "SEVERITY",
    evidencePrefix: "Evidence:",

    decodedQrTitle: "Decoded QR Code Payload",
    extractedTextTitle: "Visible Text Extracted from Screenshot",

    safeBoundaryReplyTitle: "Safe Boundary Reply",
    copyShort: "Copy",
    incidentPacketTitle: "Cybercrime Incident Packet",
    copyPacket: "Copy Packet",
    incidentPacketDesc:
      "Copies a structured summary with defanged links, extracted UPI/phone details, and official reporting portals (1930 / cybercrime.gov.in / reportfraud.ftc.gov).",

    immediateActionsTitle: "Recommended Immediate Actions",
    preventionAdviceTitle: "Prevention & Reporting Advice",
    defenseTraceTitle: "Security Boundary & AI Defense Trace",
    defenseTraceItems: {
      boundary: "Untrusted data boundary isolation (<untrusted_submission>) active for AI evaluation.",
      unicodeLabel: "Invisible Unicode / zero-width scrub:",
      unicodeFlagged: "Obfuscation detected & stripped",
      unicodeClean: "Clean",
      promptGuardLabel: "Prompt-injection guard:",
      promptGuardFlagged: "Override attempt neutralized",
      promptGuardClean: "No override attempts detected",
      ssrf: "SSRF protection: Destination URLs are never requested by the backend server.",
      zod: "Zod strict output schema verification passed before rendering.",
    },
    limitationsTitle: "Limitations & Verification Notice",

    dashboardTitle: "Local Security Dashboard",
    dashboardSubtitle:
      "Statistics below reflect only analyses stored privately in this browser. Clear or pause local storage at any time.",
    localHistoryLabel: "Local History:",
    historyOn: "On",
    historyPaused: "Paused",
    quickAnalyze: "Quick Analyze",
    kpiStoredTitle: "Stored Browser Scans",
    kpiStoredSub: "Private to this device",
    kpiHighTitle: "High & Critical Findings",
    kpiHighSub: "Score ≥ 50 / 100",
    kpiAvgTitle: "Average Risk Score",
    kpiAvgSub: "Across stored reports",
    kpiTopTitle: "Top Detected Pattern",
    kpiTopEmpty: "No scans yet",
    kpiTopEmptySub: "Run a scan to populate",
    kpiOccurrenceSuffix: "occurrence(s)",
    riskDistTitle: "Risk Level Distribution",
    riskDistEmpty: "No local scan records yet. Run an analysis or demo scenario to view your risk breakdown.",
    catDistTitle: "Scam Category Distribution",
    catDistEmpty: "Detected categories will summarize here automatically after your first scan.",
    checklistTitle: "Daily Scam Prevention Checklist",
    checklistItems: [
      "Never enter a UPI PIN or scan a QR code to receive money or refunds.",
      "Never share SMS OTPs, CVVs, or remote screen codes (AnyDesk/TeamViewer).",
      "Verify urgent bank or boss requests via an independently saved phone number.",
      "Inspect domain spelling carefully before entering credentials on any web link.",
    ],
    recentAnalysesTitle: "Recent Analyses",
    recentAnalysesNote:
      "Only brief preview labels and risk metadata are retained locally—full sensitive raw payloads are omitted.",
    searchHistoryPlaceholder: "Search history...",
    allRisks: "All Risks",
    allTypes: "All Types",
    riskShortLabels: {
      CRITICAL: "Critical",
      HIGH: "High",
      MEDIUM: "Medium",
      LOW: "Low",
    },
    clearAll: "Clear All",
    confirmDeleteAll: "Confirm Delete All",
    cancelLabel: "Cancel",
    noStoredTitle: "No stored analyses yet.",
    noStoredSub: "Run a message, email, URL, or screenshot scan to see your history and statistics here.",
    runFirstAnalysis: "Run First Analysis",
    noMatchingHistory: "No history entries match your current search or filters.",
    demoBadge: "Demo",
    viewReport: "View Report",
    deleteReportAria: "Delete report",
    closeReport: "Close Report",
    toastClearedAll: "Cleared all local browser history.",
    toastDeletedOne: "Deleted report from local history.",

    educationTitle: "Scam Education Center",
    educationSubtitle:
      "Learn how modern digital scams operate, recognize early red flags, and test your instincts with the interactive safety quiz.",
    searchPlaybooksPlaceholder: "Search 12 scam playbooks...",
    noPlaybooksMatch: "No scam playbooks match your search.",
    readPlaybookCta: "Read Playbook & Warning Signs →",
    quizBadge: "Interactive Scam Defense Quiz",
    quizTitle: "Test Your Scam Recognition Instincts",
    scoreLabel: "Score:",
    retakeLabel: "Retake",
    explanationLabel: "Explanation:",
    answeredOfPrefix: "Answered",
    answeredOfMid: "of",
    answeredOfSuffix: "questions",
    checkAnswersCta: "Check Answers & View Score",
    modalWhatItIs: "What It Is",
    modalHowItWorks: "How It Works",
    modalWarningSigns: "Warning Signs",
    modalExample: "Illustrative Example",
    modalHowToStaySafe: "How to Stay Safe",
    closeTopicAria: "Close topic details",
  },
  hi: {
    brand: "AI Scam Shield",
    navHome: "मुख्य पृष्ठ",
    navAnalyzer: "स्कैम जांच",
    navDashboard: "डैशबोर्ड",
    navEducation: "सुरक्षा शिक्षा",
    ctaAnalyze: "अभी जांचें",
    openMenuLabel: "नेविगेशन मेनू खोलें",
    closeMenuLabel: "नेविगेशन मेनू बंद करें",
    switchToHindi: "English (हिंदी में बदलें)",
    switchToEnglish: "हिंदी (Switch to English)",
    switchLangShort: "हिं / EN",
    lightMode: "लाइट मोड",
    darkMode: "डार्क मोड",
    lightModeLabel: "लाइट",
    darkModeLabel: "डार्क",
    dismissToast: "सूचना बंद करें",

    heroEyebrow: "साक्ष्य-आधारित डिजिटल स्कैम सुरक्षा",
    heroHeadline: "क्लिक करने से पहले सोचें।",
    heroSubheadline: "AI के साथ डिजिटल घोटालों को पहचानें, समझें और रोकें।",
    heroDescription:
      "कोई भी संदिग्ध SMS, व्हाट्सएप संदेश, ईमेल, वेबसाइट लिंक या स्क्रीनशॉट पेस्ट करें। AI Scam Shield ठोस खतरे के संकेत निकालता है, आसान भाषा में चालबाज़ी समझाता है और तुरंत सुरक्षित कदम बताता है।",
    heroSecondaryCta: "सुरक्षा प्रक्रिया देखें",
    heroTags: [
      "सर्वर-साइड Gemini AI + नियम इंजन",
      "QR कोड पेलोड डिकोडिंग",
      "निजी ब्राउज़र इतिहास",
    ],
    shieldModesValue: "4 मोड",
    shieldModesLabel: "टेक्स्ट · मेल · URL · इमेज",
    shieldScoreLabel: "संकेतक जोखिम स्कोर",
    shieldSafeValue: "SSRF-सुरक्षित",
    shieldSafeLabel: "लिंक खोले बिना जांच",

    howItWorksTitle: "AI Scam Shield कैसे काम करता है",
    howItWorksSubtitle:
      "हर इनपुट पृथक सत्यापन, संरचनात्मक खतरा जांच और स्पष्ट जोखिम स्कोरिंग से गुजरता है।",
    steps: [
      {
        step: "01. सुरक्षित रूप से सामग्री भेजें",
        title: "चार वास्तविक इनपुट मोड",
        desc: "SMS/व्हाट्सएप संदेश, ईमेल हेडर व बॉडी, वेब लिंक (URL), या PNG/JPEG स्क्रीनशॉट की जांच करें। अविश्वसनीय इनपुट को प्रॉम्प्ट-इंजेक्शन से अलग रखा जाता है।",
      },
      {
        step: "02. दो-स्तरीय खतरा विश्लेषण",
        title: "AI तर्क + निश्चित सुरक्षा नियम",
        desc: "Gemini AI धोखाधड़ी के इरादे और स्क्रीनशॉट टेक्स्ट को पढ़ता है, जबकि सर्वर नियम नकली डोमेन, QR कोड और OTP जाल की जांच करते हैं—AI उपलब्ध न होने पर भी पूरा नियम-आधारित विश्लेषण चलता है।",
      },
      {
        step: "03. स्पष्ट कार्य योजना",
        title: "सिर्फ लेबल नहीं, ठोस सबूत",
        desc: "0–100 संकेतक जोखिम स्कोर, संदेश से सटीक उद्धृत सबूत, हर संकेत के खतरे का कारण, सीमाएं और तुरंत अपनाने योग्य सुरक्षित कदम प्राप्त करें।",
      },
    ],

    modulesTitle: "विशेष सुरक्षा मॉड्यूल",
    modulesSubtitle: "संदिग्ध संदेश आपको जिस माध्यम से मिला है, उसके अनुसार जांच मोड चुनें।",
    browseGuides: "12 स्कैम गाइड देखें →",
    modules: [
      {
        mode: "message",
        badge: "SMS · व्हाट्सएप · चैट",
        title: "संदेश और सोशल इंजीनियरिंग विश्लेषक",
        desc: "जल्दबाजी का दबाव, OTP/PIN चोरी, फर्जी नौकरी शुल्क, गारंटीड क्रिप्टो रिटर्न और छोटे किए गए संदिग्ध लिंक की पहचान करता है।",
        cta: "संदेश जांच खोलें →",
      },
      {
        mode: "email",
        badge: "प्रेषक · विषय · अटैचमेंट",
        title: "ईमेल फ़िशिंग निरीक्षक",
        desc: "ब्रांड के दावे की तुलना मुफ्त वेबमेल डोमेन से करता है, खतरनाक अटैचमेंट (.html, .zip, .exe) और अंदर मौजूद लिंक की जांच करता है।",
        cta: "ईमेल जांच खोलें →",
      },
      {
        mode: "url",
        badge: "SSRF-सुरक्षित · बिना विज़िट जांच",
        title: "URL और नकली डोमेन स्कैनर",
        desc: "संदिग्ध साइट को खोले बिना ही नकली ब्रांड स्पेलिंग, Punycode अक्षर, सीधे IP पते, URL शॉर्टनर और संदिग्ध सबडोमेन की जांच करता है।",
        cta: "URL स्कैनर खोलें →",
      },
      {
        mode: "image",
        badge: "PNG · JPEG · QR डिकोडर",
        title: "मल्टीमोडल स्क्रीनशॉट और QR विश्लेषक",
        desc: "Gemini विज़न से चैट या पेमेंट स्क्रीनशॉट का टेक्स्ट निकालता है और मैजिक-बाइट जांच के साथ छिपे UPI या वेब QR कोड को डिकोड करता है।",
        cta: "स्क्रीनशॉट जांच खोलें →",
      },
    ],

    useCasesTitle: "खतरे और दैनिक उपयोग के मामले",
    useCasesSubtitle:
      "नौकरी के ऑफर जांचने वाले छात्रों, UPI व KYC धोखाधड़ी से बचने वाले परिवारों और संदिग्ध चालान जांचने वाले पेशेवरों के लिए निर्मित।",
    useCasesAudiences: [
      {
        title: "छात्र और नौकरी तलाशने वाले",
        desc: "पैसे देने से पहले फर्जी इंटर्नशिप ऑफर लेटर, टेलीग्राम टास्क स्कैम और रजिस्ट्रेशन शुल्क के जाल को पहचानें।",
      },
      {
        title: "दैनिक बैंकिंग और ऑनलाइन खरीदार",
        desc: "आने वाले UPI QR स्क्रीनशॉट डिकोड करें और तत्काल KYC या बिजली कटौती वाले संदिग्ध SMS की सुरक्षित जांच करें।",
      },
    ],
    scamCategoryChips: [
      "फ़िशिंग ईमेल",
      "UPI कलेक्ट व QR स्कैम",
      "OTP हाइजैकिंग",
      "फर्जी नौकरी ऑफर",
      "क्रिप्टो व रिटर्न धोखाधड़ी",
      "लॉटरी व इनाम जाल",
      "फर्जी कस्टमर सपोर्ट",
      "KYC / PAN फ़िशिंग",
      "डिजिटल अरेस्ट उगाही",
      "नकली शॉपिंग साइटें",
      "रिमोट एक्सेस स्कैम",
      "बॉस / मित्र बनकर धोखा",
    ],

    securityEyebrow: "गोपनीयता और सुरक्षा संरचना",
    securityTitle: "बिना नया जोखिम पैदा किए खतरों की जांच के लिए डिज़ाइन किया गया",
    securityDesc:
      "सभी API कुंजियाँ पूरी तरह सर्वर पर सुरक्षित रहती हैं। अपलोड की गई फ़ाइलें मैजिक बाइट्स से सत्यापित होती हैं और कभी चलाई नहीं जातीं। प्रॉम्प्ट इंजेक्शन से बचाव के लिए टेक्स्ट को सुरक्षित सीमाओं में रखा जाता है और कोई भी संदिग्ध URL सर्वर से खोला नहीं जाता।",
    scopeNoticeTitle: "महत्वपूर्ण सीमा सूचना",
    disclaimerBanner:
      "केवल संकेतक सहायता: यह जोखिम स्कोर संभावित चेतावनी संकेतों को दर्शाता है—यह धोखाधड़ी का कानूनी प्रमाण या सुरक्षा की गारंटी नहीं है। आधिकारिक जांच का विकल्प नहीं है।",

    faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    faqs: [
      {
        q: "क्या AI Scam Shield गारंटी देता है कि कोई संदेश या लिंक 100% सुरक्षित है?",
        a: "कोई भी स्वचालित टूल पूर्ण सुरक्षा की गारंटी नहीं दे सकता। AI Scam Shield 0–100 संकेतक जोखिम स्कोर और पाए गए सबूत दिखाता है। कम जोखिम (LOW RISK) आने पर भी किसी अनपेक्षित अनुरोध को आधिकारिक नंबर या ऐप से स्वयं सत्यापित करें।",
      },
      {
        q: "क्या आपका बैकएंड सर्वर संदिग्ध URL को खोलता या फ़ेच करता है?",
        a: "नहीं। उपयोगकर्ताओं और सर्वर को SSRF, मैलवेयर रीडायरेक्ट और ट्रैकिंग पिक्सेल से बचाने के लिए, URL विश्लेषण लक्ष्य सर्वर से संपर्क किए बिना स्थानीय रूप से HTTPS, Punycode, नकली ब्रांड नाम, IP होस्ट और संदिग्ध पथ पैटर्न की जांच करता है।",
      },
      {
        q: "मेरा जांच इतिहास कहाँ सहेजा जाता है?",
        a: "आपका विश्लेषण इतिहास केवल आपके अपने ब्राउज़र के लोकल स्टोरेज में निजी रूप से सहेजा जाता है। आप डैशबोर्ड से कभी भी सेविंग रोक सकते हैं, रिपोर्ट हटा सकते हैं या पूरा इतिहास मिटा सकते हैं।",
      },
      {
        q: "यदि Gemini AI सेवा उपलब्ध न हो या रेट-लिमिट हो जाए तो क्या होता है?",
        a: "AI Scam Shield स्वचालित रूप से अपना निश्चित नियम-आधारित साइबर सुरक्षा इंजन सक्रिय करता है और रिपोर्ट पर स्पष्ट रूप से 'नियम-आधारित फ़ॉलबैक' लिखता है, ताकि आपको बिना भ्रम के संरचनात्मक जांच और सुरक्षा सलाह मिलती रहे।",
      },
    ],

    footerTagline: "AI Scam Shield · HACK2SKILL Prompt Wars के लिए निर्मित · डिफ़ॉल्ट रूप से ब्राउज़र-स्थानीय गोपनीयता",

    analyzerTitle: "AI स्कैम विश्लेषक",
    analyzerSubtitle:
      "संदिग्ध संदेश, ईमेल, लिंक और स्क्रीनशॉट की जांच करें और आसान भाषा में कारण तथा सुरक्षित कदम जानें।",
    modeMessage: "संदेश",
    modeEmail: "ईमेल",
    modeUrl: "URL लिंक",
    modeImage: "स्क्रीनशॉट",
    submitAnalyze: "सुरक्षा जांच शुरू करें",
    analyzingLabel: "संकेतों की जांच हो रही है...",
    demoBannerTitle: "डेमो उदाहरण (तुरंत लाइव जांच)",
    demoBannerHint: "लाइव बैकएंड पर जांच चलाने के लिए किसी भी उदाहरण पर क्लिक करें",
    demoChipPrefix: "डेमो:",
    demoActiveBannerPrefix: "सक्रिय डेमो उदाहरण:",
    demoActiveBannerSuffix: "(लाइव बैकएंड API द्वारा जांचा गया)",
    analysisModesAria: "विश्लेषण मोड",

    msgLabel: "संदिग्ध SMS, व्हाट्सएप या चैट संदेश",
    msgPlaceholder:
      "संदिग्ध संदेश का पूरा टेक्स्ट यहाँ पेस्ट करें (जैसे बैंक KYC चेतावनी, नौकरी का ऑफर, लॉटरी संदेश या पेमेंट मांग)...",
    minCharsLabel: "कम से कम 10 अक्षर आवश्यक",
    msgContextLabel: "यह संदेश कहाँ मिला? (वैकल्पिक)",
    msgContextPlaceholder: "उदा., अनजान नंबर से व्हाट्सएप, SMS शॉर्ट कोड",

    emailSenderLabel: "प्रेषक का नाम और ईमेल पता",
    emailSenderPlaceholder: "उदा., Support <help@gmail.com>",
    emailAttachmentsLabel: "अटैचमेंट का नाम (यदि कोई हो)",
    emailAttachmentsPlaceholder: "उदा., Invoice_Form.html, Offer.zip",
    emailSubjectLabel: "ईमेल का विषय (Subject)",
    emailSubjectPlaceholder: "उदा., Urgent: Verify your billing details within 24 hours",
    emailBodyLabel: "ईमेल का मुख्य संदेश",
    emailBodyPlaceholder: "ईमेल का पूरा टेक्स्ट और उसमें मौजूद लिंक यहाँ पेस्ट करें...",

    urlLabel: "संदिग्ध वेबसाइट लिंक (URL) या शॉर्ट लिंक",
    urlPlaceholder: "उदा., http://paypa1-verify.xyz/login",
    urlSafetyGuarantee:
      "सुरक्षा गारंटी: हमारा सर्वर लिंक को कभी खोलता या विज़िट नहीं करता—केवल स्थानीय संरचना की जांच करता है।",
    urlContextLabel: "आपको यह लिंक कैसे मिला? (वैकल्पिक)",
    urlContextPlaceholder: "उदा., कूरियर डिलीवरी SMS में मिला",

    imageLabel: "स्क्रीनशॉट अपलोड करें (PNG, JPG, JPEG · अधिकतम 5 MB)",
    imageDropTitle: "स्क्रीनशॉट चुनने के लिए क्लिक करें",
    imageDropSubtitle: "चैट स्क्रीनशॉट, नकली पेमेंट रसीद और QR कोड इमेज समर्थित हैं",
    imageRemove: "हटाएं",
    imageNotesLabel: "अतिरिक्त जानकारी (वैकल्पिक)",
    imageNotesPlaceholder: "उदा., विक्रेता ने रिफंड पाने के लिए यह QR स्कैन करने को कहा",
    retryLabel: "पुनः प्रयास करें",

    loadingTitle: "बहु-स्तरीय खतरा जांच चल रही है",
    loadingDesc:
      "जल्दबाजी का दबाव, OTP/पासवर्ड जाल, नकली डोमेन पैटर्न और साक्ष्यों का सत्यापन किया जा रहा है...",
    readyTitle: "जांच के लिए तैयार",
    readyDesc:
      "पूरी साक्ष्य-आधारित जोखिम रिपोर्ट बनाने के लिए बाईं ओर संदेश, ईमेल, URL या स्क्रीनशॉट डालें—या ऊपर किसी डेमो उदाहरण पर क्लिक करें।",

    errUnsupportedImage: "असमर्थित फ़ाइल प्रकार। कृपया PNG, JPG या JPEG स्क्रीनशॉट अपलोड करें।",
    errImageTooLarge: "स्क्रीनशॉट 5 MB की सीमा से बड़ा है।",
    errImageRead: "चयनित इमेज फ़ाइल पढ़ी नहीं जा सकी।",
    errMinMsg: "जांच के लिए कृपया कम से कम 10 अक्षरों का संदेश लिखें।",
    errMinEmail: "कृपया ईमेल संदेश के कम से कम 10 अक्षर पेस्ट करें।",
    errInvalidUrl: "कृपया एक मान्य URL या डोमेन नाम दर्ज करें।",
    errUploadFirst: "कृपया पहले PNG या JPEG स्क्रीनशॉट अपलोड करें।",
    errGenericAnalyze: "विश्लेषण विफल रहा। कृपया पुनः प्रयास करें।",
    errUrlInspect: "URL जांच विफल रही।",
    extractedUrlContext: "पिछली जांची गई सामग्री से निकाला गया लिंक",
    toastDemoDone: "डेमो जांच पूर्ण",
    toastAnalysisDone: "विश्लेषण पूर्ण",
    toastUrlXrayDone: "URL X-Ray जांच पूर्ण",

    riskLevels: {
      LOW: "कम जोखिम",
      MEDIUM: "मध्यम जोखिम",
      HIGH: "उच्च जोखिम",
      CRITICAL: "अत्यधिक गंभीर जोखिम",
    },
    riskBadgeSuffix: "जोखिम",
    riskFactorBreakdown: "जोखिम कारक विवरण",
    factorStatuses: {
      flagged: "संदिग्ध",
      uncertain: "समीक्षा करें",
      clear: "सामान्य",
    },
    reportSuffix: "रिपोर्ट",
    engineGeminiLabel: "Gemini AI + सुरक्षा नियम",
    engineFallbackLabel: "नियम-आधारित फ़ॉलबैक",
    reportTitle: "खतरा मूल्यांकन और साक्ष्य विवरण",
    copyReport: "रिपोर्ट कॉपी करें",
    copiedLabel: "कॉपी हो गया",
    exportJson: "JSON डाउनलोड",
    savePdf: "PDF सहेजें",
    toastReportCopied: "विश्लेषण रिपोर्ट क्लिपबोर्ड पर कॉपी हो गई।",
    toastCopyFailed: "स्वतः कॉपी नहीं हो सका। JSON डाउनलोड या PDF सहेजें का उपयोग करें।",
    toastReplyCopied: "सुरक्षित उत्तर टेम्पलेट कॉपी हो गया।",
    toastClipboardUnavailable: "क्लिपबोर्ड उपलब्ध नहीं है।",
    toastPacketCopied: "रिपोर्टिंग के लिए सुरक्षित घटना सारांश कॉपी हो गया।",
    toastJsonDownloaded: "JSON रिपोर्ट डाउनलोड हो गई।",

    promptInjectionTitle: "प्रॉम्प्ट इंजेक्शन हेरफेर प्रयास को रोका गया",
    promptInjectionDesc:
      "इस सामग्री में सुरक्षा नियमों को बदलने या जोखिम स्कोर 0 दिखाने की छिपी कोशिश थी। AI Scam Shield ने इसे अविश्वसनीय डेटा मानकर अलग किया और सुरक्षा सीमा लागू रखी।",
    obfuscationTitle: "छिपे हुए यूनिकोड अक्षर हटाए गए",
    obfuscationDesc:
      "कीवर्ड जांच से बचने के लिए डाले गए अदृश्य ज़ीरो-विड्थ या दिशा नियंत्रण अक्षरों को जांच से पहले साफ कर दिया गया।",

    assessmentSummary: "मूल्यांकन सारांश",
    categoriesLabel: "श्रेणियाँ:",
    confidenceLabel: "विश्वसनीयता स्तर:",

    urlAnatomyTitle: "URL संरचना एक्स-रे (इस लिंक का असली मालिक कौन है)",
    urlAnatomyHint: "पहले “/” से पहले दाएं से बाएं पढ़ें",
    urlProtocol: "प्रोटोकॉल",
    urlSubdomain: "सबडोमेन लेबल",
    urlOwnerDomain: "असली मालिक डोमेन",
    urlPathQuery: "पथ और क्वेरी पैरामीटर",
    urlDeceptionPrefix: "धोखे की पहचान: “",
    urlDeceptionMid: "” केवल एक सबडोमेन है—इस वेबसाइट का असली मालिक",
    urlDeceptionSuffix: " है, न कि भरोसेमंद ब्रांड।",

    tableHostname: "होस्टनाम",
    tableProtocolPort: "प्रोटोकॉल / पोर्ट",
    tablePortWord: "पोर्ट",
    tableHeuristicSignals: "संरचनात्मक संकेत",
    tableNoAnomalies: "डोमेन संरचना में कोई स्पष्ट गड़बड़ी नहीं मिली",
    tableExternalRep: "बाहरी प्रतिष्ठा जांच",
    sigLookalike: "नकली मिलता-जुलता ब्रांड",
    sigShortener: "URL शॉर्टनर",
    sigSuspiciousTld: "उच्च-दुरुपयोग TLD",
    sigPunycode: "Punycode / गैर-ASCII",
    sigDirectIp: "सीधा IP होस्ट",
    sigPrivateIp: "निजी/लोकल IP",
    repStatuses: {
      not_configured: "कॉन्फ़िगर नहीं",
      checked_clean: "स्वच्छ पाया गया",
      checked_flagged: "खतरनाक चिह्नित",
      check_failed: "जांच विफल",
    },

    extractedArtifactsTitle: "निकाले गए तत्व (सुरक्षित रूप से निष्क्रिय)",
    extractedArtifactsDesc: "गलती से क्लिक न हो इसलिए लिंक को स्वतः निष्क्रिय (defang) कर दिया गया है।",
    inspectUrlXray: "URL X-Ray में जांचें →",
    upiHandlesLabel: "UPI आईडी:",
    phoneNumbersLabel: "फ़ोन नंबर:",

    detectedIndicatorsTitle: "पाए गए संदिग्ध संकेत",
    noIndicatorsText:
      "इस सामग्री में कोई सामान्य स्कैम संकेत नहीं मिला। फिर भी किसी अनजान प्रेषक पर क्लिक करने या जानकारी देने से पहले सत्यापन करें।",
    severitySuffix: "गंभीरता",
    evidencePrefix: "सबूत:",

    decodedQrTitle: "डिकोड किया गया QR कोड डेटा",
    extractedTextTitle: "स्क्रीनशॉट से निकाला गया टेक्स्ट",

    safeBoundaryReplyTitle: "सुरक्षित उत्तर टेम्पलेट",
    copyShort: "कॉपी",
    incidentPacketTitle: "साइबर क्राइम रिपोर्टिंग पैकेट",
    copyPacket: "पैकेट कॉपी करें",
    incidentPacketDesc:
      "निष्क्रिय किए गए लिंक, UPI/फ़ोन विवरण और आधिकारिक शिकायत पोर्टल (1930 / cybercrime.gov.in) के साथ तैयार सारांश कॉपी करता है।",

    immediateActionsTitle: "तुरंत करने योग्य सुरक्षित कदम",
    preventionAdviceTitle: "बचाव और रिपोर्टिंग सलाह",
    defenseTraceTitle: "सुरक्षा सीमा और AI रक्षा विवरण",
    defenseTraceItems: {
      boundary: "AI मूल्यांकन के लिए अविश्वसनीय डेटा सीमा अलगाव (<untrusted_submission>) सक्रिय है।",
      unicodeLabel: "अदृश्य यूनिकोड / ज़ीरो-विड्थ सफाई:",
      unicodeFlagged: "छिपे अक्षर मिले और हटाए गए",
      unicodeClean: "स्वच्छ",
      promptGuardLabel: "प्रॉम्प्ट-इंजेक्शन सुरक्षा:",
      promptGuardFlagged: "हेरफेर का प्रयास विफल किया गया",
      promptGuardClean: "कोई हेरफेर प्रयास नहीं मिला",
      ssrf: "SSRF सुरक्षा: बैकएंड सर्वर कभी भी गंतव्य URL पर अनुरोध नहीं भेजता।",
      zod: "प्रदर्शन से पहले Zod सख्त आउटपुट स्कीमा सत्यापन सफल रहा।",
    },
    limitationsTitle: "सीमाएं और सत्यापन सूचना",

    dashboardTitle: "निजी सुरक्षा डैशबोर्ड",
    dashboardSubtitle:
      "ये आंकड़े केवल आपके इस ब्राउज़र में सहेजे गए विश्लेषणों पर आधारित हैं। आप कभी भी इतिहास मिटा या रोक सकते हैं।",
    localHistoryLabel: "लोकल इतिहास:",
    historyOn: "चालू",
    historyPaused: "रुका हुआ",
    quickAnalyze: "त्वरित जांच",
    kpiStoredTitle: "सहेजी गई ब्राउज़र जांच",
    kpiStoredSub: "केवल इस डिवाइस पर निजी",
    kpiHighTitle: "उच्च और गंभीर खतरे",
    kpiHighSub: "स्कोर ≥ 50 / 100",
    kpiAvgTitle: "औसत जोखिम स्कोर",
    kpiAvgSub: "सहेजी गई रिपोर्टों में",
    kpiTopTitle: "सबसे अधिक पाया गया पैटर्न",
    kpiTopEmpty: "अभी कोई जांच नहीं",
    kpiTopEmptySub: "डेटा देखने के लिए जांच चलाएं",
    kpiOccurrenceSuffix: "बार मिला",
    riskDistTitle: "जोखिम स्तर वितरण",
    riskDistEmpty: "अभी कोई स्थानीय जांच रिकॉर्ड नहीं है। जोखिम विवरण देखने के लिए विश्लेषण या डेमो चलाएं।",
    catDistTitle: "स्कैम श्रेणी वितरण",
    catDistEmpty: "आपकी पहली जांच के बाद श्रेणियाँ यहाँ स्वतः दिखाई देंगी।",
    checklistTitle: "दैनिक स्कैम बचाव चेकलिस्ट",
    checklistItems: [
      "पैसे या रिफंड प्राप्त करने के लिए कभी भी UPI PIN न डालें और न ही QR कोड स्कैन करें।",
      "SMS OTP, CVV या रिमोट स्क्रीन कोड (AnyDesk/TeamViewer) कभी साझा न करें।",
      "बैंक या बॉस के तत्काल अनुरोध की पुष्टि हमेशा पहले से सहेजे गए आधिकारिक नंबर पर कॉल करके करें।",
      "किसी भी वेब लिंक पर लॉगिन करने से पहले डोमेन की स्पेलिंग ध्यान से जांचें।",
    ],
    recentAnalysesTitle: "हाल के विश्लेषण",
    recentAnalysesNote:
      "स्थानीय रूप से केवल संक्षिप्त शीर्षक और जोखिम डेटा सहेजा जाता है—पूरा संवेदनशील टेक्स्ट संग्रहीत नहीं होता।",
    searchHistoryPlaceholder: "इतिहास खोजें...",
    allRisks: "सभी जोखिम",
    allTypes: "सभी प्रकार",
    riskShortLabels: {
      CRITICAL: "अत्यधिक गंभीर",
      HIGH: "उच्च",
      MEDIUM: "मध्यम",
      LOW: "कम",
    },
    clearAll: "सब मिटाएं",
    confirmDeleteAll: "सभी हटाने की पुष्टि करें",
    cancelLabel: "रद्द करें",
    noStoredTitle: "अभी कोई सहेजा गया विश्लेषण नहीं है।",
    noStoredSub: "यहाँ इतिहास और आंकड़े देखने के लिए संदेश, ईमेल, URL या स्क्रीनशॉट की जांच करें।",
    runFirstAnalysis: "पहली जांच चलाएं",
    noMatchingHistory: "आपकी खोज या फ़िल्टर से कोई इतिहास प्रविष्टि मेल नहीं खाती।",
    demoBadge: "डेमो",
    viewReport: "रिपोर्ट देखें",
    deleteReportAria: "रिपोर्ट हटाएं",
    closeReport: "रिपोर्ट बंद करें",
    toastClearedAll: "सभी स्थानीय ब्राउज़र इतिहास मिटा दिया गया।",
    toastDeletedOne: "रिपोर्ट स्थानीय इतिहास से हटा दी गई।",

    educationTitle: "स्कैम जागरूकता केंद्र",
    educationSubtitle:
      "डिजिटल धोखाधड़ी के तरीकों को समझें, चेतावनी संकेतों को पहचानें और इंटरैक्टिव क्विज़ से अपनी तैयारी जांचें।",
    searchPlaybooksPlaceholder: "12 स्कैम गाइड खोजें...",
    noPlaybooksMatch: "आपकी खोज से कोई स्कैम गाइड मेल नहीं खाती।",
    readPlaybookCta: "गाइड और चेतावनी संकेत पढ़ें →",
    quizBadge: "इंटरैक्टिव स्कैम सुरक्षा क्विज़",
    quizTitle: "स्कैम पहचानने की अपनी समझ जांचें",
    scoreLabel: "स्कोर:",
    retakeLabel: "फिर से दें",
    explanationLabel: "स्पष्टीकरण:",
    answeredOfPrefix: "",
    answeredOfMid: "/",
    answeredOfSuffix: "प्रश्नों के उत्तर दिए गए",
    checkAnswersCta: "उत्तर जांचें और स्कोर देखें",
    modalWhatItIs: "यह क्या है",
    modalHowItWorks: "यह कैसे काम करता है",
    modalWarningSigns: "चेतावनी के संकेत",
    modalExample: "उदाहरण",
    modalHowToStaySafe: "सुरक्षित कैसे रहें",
    closeTopicAria: "विवरण बंद करें",
  },
};
