import {
  classifyRiskLevel,
  type AnalysisMode,
  type AppLanguage,
  type DetectedIndicator,
  type QrDecodedPayload,
  type RiskBreakdownItem,
  type ScamAnalysisResult,
  type UrlDetails,
} from "../../shared/schemas.ts";
import { detectPromptInjection, normalizeStealthText } from "../security/promptInjection.ts";
import { extractArtifactsFromText, inspectUrlStructure } from "../security/urlInspector.ts";

interface PatternRule {
  id: string;
  name: string;
  category: string;
  severity: DetectedIndicator["severity"];
  weight: number;
  factor: "Urgency & Pressure" | "Financial & Credential Risk" | "Impersonation & Authority" | "Technical & Attachment Risk";
  regex: RegExp;
  explanation: string;
}

const TEXT_RULES: PatternRule[] = [
  {
    id: "otp-credential",
    name: "Request for OTP, PIN, or Credentials",
    category: "OTP / Credential Theft",
    severity: "CRITICAL",
    weight: 42,
    factor: "Financial & Credential Risk",
    regex: /\b(share|send|enter|provide|verify|confirm|tell)\b[^.\n]{0,35}\b(otp|one[- ]time password|upi pin|atm pin|mpin|cvv|password|passcode)\b|\b(otp|upi pin|cvv)\s*(number|code)?\s*(is|:)?\s*(required|needed)/i,
    explanation:
      "Legitimate banks, payment apps, and support teams never ask you to share an OTP, UPI PIN, CVV, or password via message, call, or external form.",
  },
  {
    id: "remote-access",
    name: "Remote Screen-Sharing App Request",
    category: "Tech Support / Remote Access Scam",
    severity: "CRITICAL",
    weight: 45,
    factor: "Technical & Attachment Risk",
    regex: /\b(anydesk|teamviewer|quicksupport|rustdesk|ultraviewer|screen\s*share)\b/i,
    explanation:
      "Scammers ask victims to install remote-desktop apps so they can view OTPs and drain bank or wallet accounts directly.",
  },
  {
    id: "account-suspension-urgency",
    name: "Urgent Account Suspension or Disconnection Threat",
    category: "Phishing / Urgency Coercion",
    severity: "HIGH",
    weight: 30,
    factor: "Urgency & Pressure",
    regex: /\b(account|card|sim|kyc|service|electricity|power|pan)\b[^.\n]{0,40}\b(suspend(ed)?|block(ed)?|deactivat(ed|e)|terminat(ed|e)|disconnect(ed)?|freeze|frozen|expir(ed|ing))\b|\bwithin\s*(2|6|12|24)\s*hours?\b|\bimmediately\b|\bfinal\s*(warning|notice)\b/i,
    explanation:
      "Threatening sudden account suspension or service cutoff creates panic so you click a link before verifying independently.",
  },
  {
    id: "legal-intimidation",
    name: "Law Enforcement or Legal Threat Intimidation",
    category: "Impersonation / Extortion",
    severity: "HIGH",
    weight: 34,
    factor: "Impersonation & Authority",
    regex: /\b(arrest\s*warrant|police\s*case|cyber\s*crime|customs\s*seized|narcotics|legal\s*action|court\s*summons|digital\s*arrest)\b/i,
    explanation:
      "Fake police, customs, or tax threats are a common social-engineering tactic used to pressure victims into paying 'settlement' fees.",
  },
  {
    id: "advance-fee-job",
    name: "Upfront Fee or Too-Good-To-Be-True Job Offer",
    category: "Fake Job / Advance-Fee Scam",
    severity: "HIGH",
    weight: 32,
    factor: "Financial & Credential Risk",
    regex: /\b(registration\s*fee|security\s*deposit|processing\s*fee|training\s*fee|joining\s*fee)\b|\b(earn|make)\s*(₹|rs\.?|inr|\$)?\s*\d{3,6}\s*(daily|per\s*day|weekly|per\s*hour)\b|\b(like\s*youtube|subscribe\s*task|telegram\s*task|part[- ]time\s*job\s*from\s*home)\b/i,
    explanation:
      "Genuine employers never charge registration, equipment, or training deposits before hiring, nor pay large daily sums for simple social media likes.",
  },
  {
    id: "guaranteed-investment",
    name: "Unrealistic Guaranteed Investment Returns",
    category: "Investment / Crypto Fraud",
    severity: "HIGH",
    weight: 34,
    factor: "Financial & Credential Risk",
    regex: /\b(guaranteed\s*(profit|return|income)s?|double\s*your\s*money|100%\s*(risk[- ]free|profit)|daily\s*roi|crypto\s*signal\s*vip|fixed\s*daily\s*profit)\b/i,
    explanation:
      "No legitimate financial product can guarantee high, risk-free, or instant multiplied returns. This is a hallmark of investment and pig-butchering scams.",
  },
  {
    id: "lottery-prize",
    name: "Unsolicited Lottery, Prize, or Refund Claim",
    category: "Lottery / Reward Scam",
    severity: "HIGH",
    weight: 30,
    factor: "Financial & Credential Risk",
    regex: /\b(congratulations|lucky\s*draw|won\s*(a|the)?\s*(prize|lottery|jackpot|iphone|car)|unclaimed\s*(refund|cashback|reward)|claim\s*(your)?\s*(prize|reward|bonus)\s*now)\b/i,
    explanation:
      "Unexpected prize or refund notifications typically lure victims onto credential-harvesting pages or demand 'tax/processing' fees.",
  },
  {
    id: "qr-receive-money",
    name: "Claiming QR Scan or PIN Is Needed to Receive Money",
    category: "UPI / QR Code Scam",
    severity: "CRITICAL",
    weight: 42,
    factor: "Financial & Credential Risk",
    regex: /\b(scan\s*(the|this)?\s*qr|enter\s*(your)?\s*(upi\s*)?pin)\b[^.\n]{0,45}\b(receive|claim|get|credit|refund|cashback)\b/i,
    explanation:
      "Scanning a QR code or entering a UPI PIN only authorizes outgoing payments. You never need to scan a QR or enter a PIN to receive money.",
  },
  {
    id: "gift-card-crypto-payment",
    name: "Untraceable Payment Method Requested",
    category: "Payment Fraud",
    severity: "HIGH",
    weight: 30,
    factor: "Financial & Credential Risk",
    regex: /\b(gift\s*card|google\s*play\s*card|apple\s*card|steam\s*card|send\s*usdt|bitcoin\s*wallet|wire\s*transfer)\b/i,
    explanation:
      "Scammers demand gift cards or irreversible crypto transfers because those payments cannot be traced or reversed.",
  },
  {
    id: "kyc-update-lure",
    name: "Unsolicited KYC / PAN Update Demand",
    category: "KYC Phishing",
    severity: "HIGH",
    weight: 28,
    factor: "Impersonation & Authority",
    regex: /\b(update|complete|verify)\s*(your)?\s*(bank|wallet|paytm|upi|sim|pan|aadhaar)?\s*kyc\b/i,
    explanation:
      "Fake KYC expiry alerts trick users into entering banking credentials or installing malicious APK apps.",
  },
];

const IMPERSONATED_ORG_REGEX =
  /\b(sbi|hdfc|icici|axis\s*bank|paytm|phonepe|google\s*pay|rbi|reserve\s*bank|income\s*tax|paypal|amazon|microsoft|apple|netflix|fedex|dhl|whatsapp\s*support|hr\s*team)\b/i;

const FREE_MAIL_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "yahoo.co.in",
  "hotmail.com",
  "outlook.com",
  "rediffmail.com",
  "proton.me",
  "protonmail.com",
  "aol.com",
]);

const RISKY_ATTACHMENT_REGEX = /\.(exe|apk|scr|bat|cmd|msi|vbs|js|html|htm|zip|rar|docm|xlsm)\b/i;

export interface FallbackInput {
  mode: AnalysisMode;
  text: string;
  sender?: string;
  subject?: string;
  attachmentsMentioned?: string;
  url?: string;
  qrPayloads?: QrDecodedPayload[];
  language?: AppLanguage;
  engineReason?: string;
}

export function buildSafeReplyTemplate(riskLevel: ScamAnalysisResult["riskLevel"], categories: string[], lang: AppLanguage): string | undefined {
  if (riskLevel === "LOW") return undefined;
  const joined = categories.join(" ").toLowerCase();
  if (lang === "hi") {
    return "मैं किसी भी अनचाहे लिंक, OTP, UPI PIN या अग्रिम शुल्क के अनुरोध पर कार्रवाई नहीं करता/करती। मैं आधिकारिक ऐप या वेबसाइट पर जाकर स्वयं इसकी पुष्टि करूंगा/करूंगी।";
  }
  if (joined.includes("job") || joined.includes("advance-fee")) {
    return "I do not pay registration, training, or portal activation fees for job offers. I will verify any role exclusively through the company's official careers domain.";
  }
  if (joined.includes("upi") || joined.includes("qr") || joined.includes("otp")) {
    return "I never share OTPs, PINs, or scan QR codes to receive funds. I am blocking this sender and verifying directly inside my official banking app.";
  }
  return "Do not reply if the sender is unknown—block and report directly. If you must respond to a known contact whose account may be spoofed: 'I am verifying this request separately by calling your saved phone number before taking any action.'";
}

export function runRuleBasedAnalysis(input: FallbackInput): ScamAnalysisResult {
  const lang = input.language ?? "en";
  const rawCombined = [input.sender, input.subject, input.text, input.attachmentsMentioned, input.url]
    .filter(Boolean)
    .join("\n");

  const { normalized: combinedText, hadZeroWidthObfuscation } = normalizeStealthText(rawCombined);

  const indicators: DetectedIndicator[] = [];
  const categories = new Set<string>();
  const factorScores: Record<string, number> = {
    "Urgency & Pressure": 0,
    "Financial & Credential Risk": 0,
    "Link & Domain Risk": 0,
    "Impersonation & Authority": 0,
    "Technical & Attachment Risk": 0,
  };

  let rawScore = 0;

  if (hadZeroWidthObfuscation) {
    indicators.push({
      name: "Hidden Invisible Unicode Obfuscation",
      severity: "HIGH",
      evidence: "Invisible zero-width or directional control characters detected",
      explanation:
        "Attackers insert hidden zero-width characters inside words like 'OTP' or 'Ignore' to slip past spam filters and automated text scanners.",
    });
    categories.add("Adversarial / Filter Evasion");
    factorScores["Technical & Attachment Risk"] += 28;
    rawScore += 28;
  }

  // 1. Prompt injection detection
  const injection = detectPromptInjection(combinedText);
  if (injection.detected) {
    indicators.push({
      name: "Prompt Injection Attempt Detected",
      severity: "HIGH",
      evidence: injection.matchedSnippets[0] ?? "Instruction override phrase",
      explanation:
        "The submitted content contains phrases attempting to override automated security evaluation rules and force a safe verdict.",
    });
    categories.add("Adversarial / Manipulation Attempt");
    factorScores["Technical & Attachment Risk"] += 35;
    rawScore += 35;
  }

  // 2. Pattern rules over normalized text
  for (const rule of TEXT_RULES) {
    const match = combinedText.match(rule.regex);
    if (match?.[0]) {
      indicators.push({
        name: rule.name,
        severity: rule.severity,
        evidence: match[0].trim().slice(0, 220),
        explanation: rule.explanation,
      });
      categories.add(rule.category);
      factorScores[rule.factor] += rule.weight;
      rawScore += rule.weight;
    }
  }

  // 3. Email sender mismatch check
  if (input.mode === "email" && input.sender) {
    const emailMatch = input.sender.match(/[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
    const senderDomain = emailMatch?.[1]?.toLowerCase() ?? "";
    const claimsOrg = IMPERSONATED_ORG_REGEX.test(`${input.sender} ${input.subject ?? ""} ${combinedText}`);

    if (senderDomain && FREE_MAIL_DOMAINS.has(senderDomain) && claimsOrg) {
      indicators.push({
        name: "Brand Claim Sent from Free Consumer Email",
        severity: "HIGH",
        evidence: input.sender.slice(0, 160),
        explanation: `The email references a major organization or bank while originating from a free webmail domain (${senderDomain}). Official institutions send alerts from their verified corporate domain.`,
      });
      categories.add("Brand Impersonation");
      factorScores["Impersonation & Authority"] += 34;
      rawScore += 34;
    } else if (senderDomain) {
      const domainCheck = inspectUrlStructure(`https://${senderDomain}`);
      if (domainCheck.details?.lookalikeTarget || domainCheck.details?.hasSuspiciousTld) {
        for (const ind of domainCheck.indicators) {
          indicators.push({
            ...ind,
            name: `Sender Domain: ${ind.name}`,
          });
        }
        categories.add("Spoofed / Lookalike Sender Domain");
        factorScores["Impersonation & Authority"] += 32;
        rawScore += 32;
      }
    }
  }

  // 4. Suspicious email attachments mentioned
  if (input.attachmentsMentioned) {
    const attMatch = input.attachmentsMentioned.match(RISKY_ATTACHMENT_REGEX);
    if (attMatch?.[0]) {
      indicators.push({
        name: "High-Risk Attachment Extension Mentioned",
        severity: "HIGH",
        evidence: input.attachmentsMentioned.slice(0, 160),
        explanation: `Attachments ending in ${attMatch[0]} can execute scripts, launch credential-stealing HTML pages, or install malware.`,
      });
      categories.add("Malicious Attachment Risk");
      factorScores["Technical & Attachment Risk"] += 32;
      rawScore += 32;
    }
  }

  // 5. Direct URL inspection + extracted artifacts
  const artifacts = extractArtifactsFromText(combinedText);
  let primaryUrlDetails: UrlDetails | undefined;
  const urlsToInspect = input.url ? [input.url] : artifacts.urls.map((u) => u.raw);
  for (const candidateUrl of urlsToInspect) {
    const outcome = inspectUrlStructure(candidateUrl);
    if (input.url && outcome.details && !primaryUrlDetails) {
      primaryUrlDetails = outcome.details;
    }
    for (const ind of outcome.indicators) {
      if (!indicators.some((existing) => existing.name === ind.name && existing.evidence === ind.evidence)) {
        indicators.push(ind);
      }
    }
    if (outcome.scoreContribution > 0) {
      categories.add(
        outcome.details?.lookalikeTarget
          ? "Phishing / Brand Lookalike URL"
          : outcome.details?.isShortener
            ? "Obfuscated Link / Phishing"
            : "Suspicious Link Structure"
      );
      factorScores["Link & Domain Risk"] += outcome.scoreContribution;
      rawScore += outcome.scoreContribution;
    }
  }

  // 6. QR Code decoded payloads from screenshot mode
  if (input.qrPayloads && input.qrPayloads.length > 0) {
    for (const qr of input.qrPayloads) {
      if (qr.type === "upi") {
        indicators.push({
          name: "UPI Payment QR Code in Image",
          severity: "HIGH",
          evidence: qr.raw.slice(0, 180),
          explanation:
            "A UPI payment QR code was decoded from the screenshot. Remember that scanning a QR code always sends money; never scan one to claim a prize or refund.",
        });
        categories.add("UPI / QR Payment Scam");
        factorScores["Financial & Credential Risk"] += 35;
        rawScore += 35;
      } else if (qr.type === "url") {
        const qrUrlOutcome = inspectUrlStructure(qr.raw);
        for (const ind of qrUrlOutcome.indicators) {
          indicators.push({ ...ind, name: `QR URL: ${ind.name}` });
        }
        factorScores["Link & Domain Risk"] += qrUrlOutcome.scoreContribution;
        rawScore += qrUrlOutcome.scoreContribution;
      }
    }
  }

  const finalScore = Math.min(98, Math.max(indicators.length > 0 ? 18 : 6, rawScore));
  const riskLevel = classifyRiskLevel(finalScore);

  if (categories.size === 0) {
    categories.add(riskLevel === "LOW" ? "No Obvious Scam Patterns" : "Unverified Content");
  }

  const riskBreakdown: RiskBreakdownItem[] = Object.entries(factorScores).map(([factor, val]) => {
    const capped = Math.min(100, val);
    return {
      factor,
      weight: capped,
      status: capped >= 25 ? "flagged" : capped > 0 ? "uncertain" : "clear",
    };
  });

  const confidence: ScamAnalysisResult["confidence"] =
    input.mode === "image" && (!input.text || input.text.trim().length < 15)
      ? "LOW"
      : indicators.length >= 2
        ? "HIGH"
        : "MEDIUM";

  const isHi = lang === "hi";
  const summary =
    riskLevel === "CRITICAL" || riskLevel === "HIGH"
      ? isHi
        ? `नियम-आधारित सुरक्षा जांच में ${indicators.length} प्रमुख धोखाधड़ी संकेत मिले हैं। इस सामग्री में संदिग्ध लिंक, तत्काल दबाव, या संवेदनशील जानकारी/पैसे की मांग शामिल है।`
        : `Rule-based inspection detected ${indicators.length} significant scam indicator(s), including patterns linked to ${Array.from(categories).slice(0, 2).join(" and ")}. Treat this content as unsafe until verified through official channels.`
      : riskLevel === "MEDIUM"
        ? isHi
          ? `इस सामग्री में कुछ संदिग्ध संकेत मिले हैं जिनकी सावधानीपूर्वक पुष्टि आवश्यक है। किसी भी लिंक पर क्लिक करने से पहले आधिकारिक स्रोत से जांच करें।`
          : `Rule-based inspection detected moderate warning signals (${indicators.length} indicator(s)). Do not act on links or requests without independently verifying the sender.`
        : isHi
          ? `इस सामग्री में कोई स्पष्ट घोटाले के संकेत नहीं मिले, हालांकि इसका अर्थ यह नहीं है कि यह 100% सुरक्षित है। हमेशा प्रेषक की पहचान स्वयं सत्यापित करें।`
          : `No high-severity scam patterns were flagged by deterministic rules. However, absence of obvious indicators is not proof of legitimacy—always verify unfamiliar senders independently.`;

  const recommendations =
    riskLevel === "LOW"
      ? isHi
        ? [
            "यदि प्रेषक अपरिचित है, तो आधिकारिक वेबसाइट या ऐप से स्वतंत्र रूप से पुष्टि करें।",
            "अनचाहे संदेशों में OTP, PIN या पासवर्ड कभी साझा न करें।",
          ]
        : [
            "Even when no obvious scam markers appear, confirm unexpected requests through an official website or phone number you look up yourself.",
            "Never share OTPs, UPI PINs, passwords, or identity documents over chat or email.",
          ]
      : isHi
        ? [
            "किसी भी संदिग्ध लिंक पर क्लिक न करें और न ही कोई ऐप डाउनलोड करें।",
            "OTP, UPI PIN, बैंक विवरण या पासवर्ड बिल्कुल साझा न करें।",
            "कोई पैसा न भेजें और न ही रिफंड प्राप्त करने के लिए QR कोड स्कैन करें।",
            "यदि बैंक या कंपनी का दावा किया गया है, तो उनकी आधिकारिक ऐप या वेबसाइट पर जाकर स्वयं जांचें।",
          ]
        : [
            "Do not click any links, download attachments, or install remote-access apps mentioned in this content.",
            "Do not share OTPs, passwords, UPI PINs, CVVs, or identity documents.",
            "Do not transfer money, pay registration fees, or scan a QR code expecting to receive funds.",
            "Verify the claim using an independently obtained official phone number, app, or website.",
          ];

  const safeActions =
    riskLevel === "LOW"
      ? [
          "Keep software and browser phishing protection enabled.",
          "If the message asks you to sign in, open a new tab and type the official domain manually.",
        ]
      : [
          "Block and report the sender within the messaging app or email client.",
          "If you already clicked a link or shared credentials, change your passwords immediately and contact your bank's official fraud helpline.",
          "In India, report cyber fraud promptly at cybercrime.gov.in or helpline 1930 (or your local national cybercrime portal).",
        ];

  const limitations = [
    "This assessment is an indicative risk score, not legal proof of fraud or guaranteed safety.",
    "Deterministic rule analysis inspects structure and known fraud patterns without contacting external destination websites.",
  ];
  if (input.mode === "image") {
    limitations.push("When AI vision is unavailable, screenshot analysis relies on QR code decoding and any user-provided notes rather than full OCR.");
  }

  const hasArtifacts = artifacts.urls.length > 0 || artifacts.upiIds.length > 0 || artifacts.phoneNumbers.length > 0;
  const categoryList = Array.from(categories).slice(0, 5);

  return {
    mode: input.mode,
    riskScore: finalScore,
    riskLevel,
    confidence,
    confidenceExplanation:
      confidence === "HIGH"
        ? "Multiple independent structural or linguistic fraud indicators matched directly against the submitted content."
        : confidence === "LOW"
          ? "Limited machine-readable text was available in fallback mode; full visual inspection requires the Gemini multimodal engine."
          : "Assessment is based on structural and linguistic heuristics without live external domain reputation data.",
    summary,
    scamCategory: categoryList,
    detectedIndicators: indicators.slice(0, 12),
    riskBreakdown,
    recommendations,
    safeActions,
    limitations,
    safeReplyTemplate: buildSafeReplyTemplate(riskLevel, categoryList, lang),
    extractedArtifacts: hasArtifacts ? artifacts : undefined,
    qrDecodedPayloads: input.qrPayloads && input.qrPayloads.length > 0 ? input.qrPayloads : undefined,
    urlDetails: primaryUrlDetails,
    promptInjectionDetected: injection.detected || undefined,
    obfuscationDetected: hadZeroWidthObfuscation || undefined,
    engine: "rule-based-fallback",
    engineNote:
      input.engineReason ??
      "Analyzed using the deterministic cybersecurity rule engine (Gemini AI service was unavailable or unconfigured).",
    analyzedAt: new Date().toISOString(),
  };
}
