import type { DetectedIndicator, ExtractedArtifacts, UrlDetails } from "../../shared/schemas.ts";

const URL_SHORTENERS = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "rb.gy",
  "cutt.ly",
  "is.gd",
  "ow.ly",
  "goo.gl",
  "shorturl.at",
  "tiny.cc",
  "rebrand.ly",
  "buff.ly",
  "v.gd",
  "s.id",
  "clk.sh",
  "short.io",
]);

const RISKY_TLDS = new Set([
  "xyz",
  "top",
  "click",
  "tk",
  "ml",
  "ga",
  "cf",
  "gq",
  "buzz",
  "icu",
  "vip",
  "work",
  "support",
  "help",
  "info",
  "loan",
  "win",
  "club",
  "online",
  "site",
]);

const TRUSTED_BRANDS: Record<string, string[]> = {
  paypal: ["paypal.com"],
  google: ["google.com", "accounts.google.com", "gmail.com"],
  microsoft: ["microsoft.com", "live.com", "outlook.com", "office.com"],
  apple: ["apple.com", "icloud.com"],
  amazon: ["amazon.com", "amazon.in"],
  netflix: ["netflix.com"],
  whatsapp: ["whatsapp.com", "wa.me"],
  hdfc: ["hdfcbank.com"],
  icici: ["icicibank.com"],
  sbi: ["sbi.co.in", "onlinesbi.sbi"],
  axis: ["axisbank.com"],
  paytm: ["paytm.com"],
  phonepe: ["phonepe.com"],
  npci: ["npci.org.in"],
  fedex: ["fedex.com"],
  dhl: ["dhl.com"],
  binance: ["binance.com"],
  coinbase: ["coinbase.com"],
  instagram: ["instagram.com"],
  facebook: ["facebook.com"],
};

const SUSPICIOUS_PATH_TERMS = [
  "kyc",
  "verify",
  "verification",
  "suspend",
  "suspended",
  "unlock",
  "login",
  "signin",
  "wallet",
  "claim",
  "reward",
  "prize",
  "lottery",
  "otp",
  "password",
  "refund",
  "urgent",
  "update-account",
  "billing",
  "confirm",
  "airdrop",
];

const EXECUTABLE_EXTENSIONS = [".apk", ".exe", ".scr", ".bat", ".cmd", ".msi", ".dmg", ".vbs", ".ps1"];

export interface UrlInspectionOutcome {
  valid: boolean;
  parseError?: string;
  dangerousScheme?: string;
  details?: UrlDetails;
  indicators: DetectedIndicator[];
  scoreContribution: number;
}

export function defangUrl(rawUrl: string): string {
  return rawUrl
    .replace(/^https:\/\//i, "hxxps://")
    .replace(/^http:\/\//i, "hxxp://")
    .replace(/\./g, "[.]");
}

export function extractArtifactsFromText(text: string): ExtractedArtifacts {
  const urlMatches = text.match(
    /https?:\/\/[^\s<>"')]+|(?:[a-z0-9-]+\.)+(?:com|in|org|net|xyz|top|click|tk|ml|ga|cf|gq|ly|co|info|site|online)(?:\/[^\s<>"')]*)?/gi
  );
  const rawUrls = Array.from(new Set((urlMatches ?? []).map((u) => u.replace(/[.,;!?]+$/, "")))).slice(0, 8);
  const urls = rawUrls.map((raw) => ({ raw, defanged: defangUrl(raw) }));

  const upiMatches = text.match(/\b[a-zA-Z0-9._-]{2,48}@(?:okaxis|okhdfcbank|okicici|oksbi|ybl|ibl|axl|paytm|apl|upi|sbi|icici|hdfcbank|fbl|jupiteraxis)\b/gi);
  const upiIds = Array.from(new Set(upiMatches ?? [])).slice(0, 8);

  const phoneMatches = text.match(/(?:\+91[\s-]?)?[6-9]\d{9}\b|\+\d{1,3}[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{4}\b/g);
  const phoneNumbers = Array.from(new Set((phoneMatches ?? []).map((p) => p.trim()))).slice(0, 8);

  return { urls, upiIds, phoneNumbers };
}

function normalizeHomoglyphs(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/5/g, "s")
    .replace(/@/g, "a")
    .replace(/rn/g, "m")
    .replace(/vv/g, "w");
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function isIpv4Address(host: string): boolean {
  const parts = host.split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
}

function isPrivateIpv4Octets(a: number, b: number): boolean {
  if (a === 127) return true; // Loopback
  if (a === 10) return true; // RFC1918
  if (a === 172 && b >= 16 && b <= 31) return true; // RFC1918
  if (a === 192 && b === 168) return true; // RFC1918
  if (a === 169 && b === 254) return true; // Link-local / cloud metadata
  if (a === 0) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
  return false;
}

function isPrivateOrReservedHost(host: string): boolean {
  const lower = host.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    lower === "localhost" ||
    lower.endsWith(".localhost") ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal") ||
    lower === "::1" ||
    lower === "::" ||
    lower === "0:0:0:0:0:0:0:1" ||
    lower.startsWith("fe80:") ||
    lower.startsWith("fc") ||
    lower.startsWith("fd")
  ) {
    return true;
  }

  // Catch IPv4-mapped IPv6 normalized by WHATWG URL (e.g., ::ffff:7f00:1 or ::ffff:127.0.0.1)
  if (lower.startsWith("::ffff:")) {
    const suffix = lower.slice(7);
    if (isIpv4Address(suffix)) {
      const [a, b] = suffix.split(".").map(Number);
      return isPrivateIpv4Octets(a, b);
    }
    const hexMatch = suffix.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (hexMatch) {
      const hi = parseInt(hexMatch[1], 16);
      const a = (hi >> 8) & 0xff;
      const b = hi & 0xff;
      return isPrivateIpv4Octets(a, b);
    }
  }

  if (isIpv4Address(lower)) {
    const [a, b] = lower.split(".").map(Number);
    return isPrivateIpv4Octets(a, b);
  }

  return false;
}

function detectLookalikeBrand(hostname: string): string | null {
  const lowerHost = hostname.toLowerCase();
  const labels = lowerHost.split(".");
  if (labels.length < 2) return null;

  const registrableDomain = labels.slice(-2).join(".");
  const sld = labels[labels.length - 2] ?? "";
  const normalizedSld = normalizeHomoglyphs(sld);

  for (const [brand, officialDomains] of Object.entries(TRUSTED_BRANDS)) {
    const isOfficial = officialDomains.some(
      (official) => lowerHost === official || lowerHost.endsWith(`.${official}`)
    );
    if (isOfficial) {
      return null;
    }

    // For short brands (<=4 chars like sbi, dhl, axis, hdfc), enforce token/label boundaries to avoid false positives (e.g. taxis.com)
    if (brand.length <= 4) {
      const tokenRegex = new RegExp(`(^|[.-])${brand}([.-]|$)`, "i");
      if (tokenRegex.test(lowerHost) || tokenRegex.test(normalizeHomoglyphs(lowerHost))) {
        return `${brand} (official: ${officialDomains[0]})`;
      }
      if (sld === brand || normalizedSld === brand) {
        return `${brand} (official: ${officialDomains[0]})`;
      }
      continue;
    }

    // Brand embedded inside non-official domain or subdomain
    if (lowerHost.includes(brand) || normalizedSld.includes(brand)) {
      return `${brand} (official: ${officialDomains[0]})`;
    }

    // Close typo on SLD (e.g., paypa1, g00gle, arnazon)
    if (Math.abs(sld.length - brand.length) <= 2) {
      const distRaw = levenshtein(sld, brand);
      const distNorm = levenshtein(normalizedSld, brand);
      if (distRaw <= 1 || distNorm <= 1) {
        return `${brand} (official: ${officialDomains[0]})`;
      }
    }

    if (registrableDomain === `${brand}.co` && !officialDomains.includes(registrableDomain)) {
      return `${brand} (official: ${officialDomains[0]})`;
    }
  }

  return null;
}

/**
 * Pure structural inspection of a user-submitted URL.
 * Never makes any outbound HTTP connection to the submitted target (SSRF-safe by design).
 */
export function inspectUrlStructure(rawInput: string): UrlInspectionOutcome {
  const trimmed = rawInput.trim();
  const indicators: DetectedIndicator[] = [];
  let score = 0;

  if (!trimmed) {
    return { valid: false, parseError: "Empty URL provided.", indicators: [], scoreContribution: 0 };
  }

  const schemeMatch = trimmed.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
  const rawScheme = schemeMatch ? schemeMatch[1].toLowerCase() : null;
  if (rawScheme && !["http", "https"].includes(rawScheme)) {
    return {
      valid: false,
      dangerousScheme: rawScheme,
      parseError: `Unsupported or potentially unsafe URI scheme "${rawScheme}:". Only http:// and https:// web URLs are inspected.`,
      indicators: [
        {
          name: "Unsafe URI Scheme",
          severity: "CRITICAL",
          evidence: `${rawScheme}: scheme`,
          explanation: `Links using "${rawScheme}:" can trigger local code execution, file access, or script injection rather than navigating to a normal website.`,
        },
      ],
      scoreContribution: 85,
    };
  }

  const candidate = rawScheme ? trimmed : `http://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      valid: false,
      parseError: "The input could not be parsed as a valid web URL.",
      indicators: [],
      scoreContribution: 0,
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const isIpAddress = isIpv4Address(hostname) || hostname.includes(":");
  if (!hostname || (!hostname.includes(".") && !isIpAddress && hostname !== "localhost")) {
    return {
      valid: false,
      parseError: "URL does not contain a valid domain hostname.",
      indicators: [],
      scoreContribution: 0,
    };
  }

  const isPrivateOrLocal = isPrivateOrReservedHost(hostname);
  const hasPunycode = hostname.includes("xn--") || /[^\x20-\x7E]/.test(trimmed);
  const labels = hostname.split(".").filter(Boolean);
  const tld = labels.length > 1 ? labels[labels.length - 1] : "";
  const registrableDomain = isIpAddress || labels.length < 2 ? hostname : labels.slice(-2).join(".");
  const subdomainPart = isIpAddress || labels.length <= 2 ? "" : labels.slice(0, -2).join(".");
  const isShortener = URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(registrableDomain);
  const hasSuspiciousTld = RISKY_TLDS.has(tld);
  const lookalikeTarget = detectLookalikeBrand(hostname);

  if (!rawScheme) {
    indicators.push({
      name: "Missing Protocol Scheme",
      severity: "LOW",
      evidence: trimmed,
      explanation: "The link omitted https://, making it unclear whether encrypted transport is supported.",
    });
    score += 5;
  } else if (parsed.protocol === "http:") {
    indicators.push({
      name: "Unencrypted HTTP Connection",
      severity: "MEDIUM",
      evidence: parsed.protocol,
      explanation: "The URL uses unencrypted HTTP instead of HTTPS. Legitimate banking, login, and payment portals require HTTPS.",
    });
    score += 18;
  }

  if (parsed.username || parsed.password || trimmed.includes("@")) {
    indicators.push({
      name: "Embedded '@' Credential Trick",
      severity: "HIGH",
      evidence: trimmed.slice(0, 140),
      explanation: "An '@' symbol inside a web URL can disguise the real destination domain, because browsers navigate to the host after the '@'.",
    });
    score += 32;
  }

  if (isIpAddress) {
    indicators.push({
      name: "Raw IP Address Hostname",
      severity: "HIGH",
      evidence: hostname,
      explanation: "Legitimate services almost always use registered domain names. Direct IP links are commonly used in phishing and malware hosting.",
    });
    score += 35;
  }

  if (isPrivateOrLocal) {
    indicators.push({
      name: "Private or Local Network Target",
      severity: "MEDIUM",
      evidence: hostname,
      explanation: "This points to an internal, loopback, or private network address rather than a public website. Server-side fetching is blocked to protect network boundaries.",
    });
    score += 20;
  }

  if (hasPunycode) {
    indicators.push({
      name: "Punycode or Non-ASCII Characters",
      severity: "HIGH",
      evidence: hostname,
      explanation: "Internationalized domain encodings (xn--) or lookalike Unicode characters can visually mimic trusted brand domains.",
    });
    score += 30;
  }

  if (lookalikeTarget) {
    indicators.push({
      name: "Potential Brand Impersonation Domain",
      severity: "CRITICAL",
      evidence: hostname,
      explanation: `The domain contains a pattern or typo resembling ${lookalikeTarget}, which is a primary phishing tactic.`,
    });
    score += 45;
  }

  if (isShortener) {
    indicators.push({
      name: "URL Shortener Obfuscation",
      severity: "MEDIUM",
      evidence: hostname,
      explanation: "Shortened links hide the true destination website until clicked, and are frequently used in SMS and WhatsApp scams.",
    });
    score += 25;
  }

  if (hasSuspiciousTld) {
    indicators.push({
      name: "High-Abuse Top-Level Domain",
      severity: "MEDIUM",
      evidence: `.${tld} (${hostname})`,
      explanation: `The .${tld} domain extension is inexpensive and heavily abused in short-lived phishing campaigns.`,
    });
    score += 18;
  }

  if (labels.length >= 4 && !isIpAddress) {
    indicators.push({
      name: "Excessive Subdomain Nesting",
      severity: "MEDIUM",
      evidence: hostname,
      explanation: "Deep subdomain chains (e.g., brand.account.verify.example.com) are often used to push the true domain name out of view on mobile screens.",
    });
    score += 16;
  }

  const fullPathAndQuery = `${parsed.pathname}${parsed.search}`.toLowerCase();
  const matchedPathTerms = SUSPICIOUS_PATH_TERMS.filter((term) => fullPathAndQuery.includes(term));
  if (matchedPathTerms.length > 0 && (lookalikeTarget || hasSuspiciousTld || parsed.protocol === "http:" || labels.length >= 4 || isIpAddress)) {
    indicators.push({
      name: "Credential or Account-Action Path Keywords",
      severity: "HIGH",
      evidence: `${parsed.pathname}${parsed.search}`.slice(0, 160),
      explanation: `The URL path uses high-urgency or credential terms (${matchedPathTerms.slice(0, 4).join(", ")}) combined with an untrusted domain structure.`,
    });
    score += 22;
  } else if (matchedPathTerms.length >= 2) {
    indicators.push({
      name: "Sensitive Action Keywords in URL Path",
      severity: "LOW",
      evidence: matchedPathTerms.slice(0, 4).join(", "),
      explanation: "Multiple account-verification or financial keywords appear in the URL path. Confirm the domain is genuine before entering credentials.",
    });
    score += 10;
  }

  const matchedExecutable = EXECUTABLE_EXTENSIONS.find((ext) => parsed.pathname.toLowerCase().endsWith(ext));
  if (matchedExecutable) {
    indicators.push({
      name: "Direct Executable or Installer Download",
      severity: "CRITICAL",
      evidence: parsed.pathname.slice(-80),
      explanation: `The link points directly to a ${matchedExecutable} file, which can install malware or remote-access spyware if opened.`,
    });
    score += 42;
  }

  const details: UrlDetails = {
    normalizedUrl: parsed.toString(),
    protocol: parsed.protocol.replace(":", ""),
    hostname,
    subdomainPart,
    registrableDomain,
    port: parsed.port || (parsed.protocol === "https:" ? "443" : "80"),
    path: parsed.pathname || "/",
    queryKeys: Array.from(parsed.searchParams.keys()).slice(0, 20),
    isIpAddress,
    isPrivateOrLocal,
    isShortener,
    hasPunycode,
    hasSuspiciousTld,
    lookalikeTarget,
    externalReputationStatus: "not_configured",
    externalReputationNotes:
      "Analyzed strictly via local structural heuristics without fetching the destination URL. External threat-intelligence feeds are not configured.",
  };

  return {
    valid: true,
    details,
    indicators,
    scoreContribution: Math.min(100, score),
  };
}

export async function checkOptionalExternalReputation(
  details: UrlDetails
): Promise<{ status: UrlDetails["externalReputationStatus"]; notes: string; flaggedThreats: string[] }> {
  const apiKey = process.env.SAFE_BROWSING_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: "not_configured",
      notes:
        "External threat-intelligence provider is not configured (SAFE_BROWSING_API_KEY unset). Assessment reflects structural heuristics and AI analysis only.",
      flaggedThreats: [],
    };
  }

  if (details.isPrivateOrLocal) {
    return {
      status: "not_configured",
      notes: "Skipped external reputation lookup for private/local network address.",
      flaggedThreats: [],
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const endpoint = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        client: { clientId: "ai-scam-shield", clientVersion: "1.0.0" },
        threatInfo: {
          threatTypes: ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
          platformTypes: ["ANY_PLATFORM"],
          threatEntryTypes: ["URL"],
          threatEntries: [{ url: details.normalizedUrl }],
        },
      }),
    });

    if (!response.ok) {
      return {
        status: "check_failed",
        notes: `External reputation provider returned HTTP ${response.status}. Falling back to heuristic and AI indicators.`,
        flaggedThreats: [],
      };
    }

    const data = (await response.json()) as { matches?: Array<{ threatType?: string }> };
    const matches = data.matches ?? [];
    if (matches.length > 0) {
      const threats = matches.map((m) => m.threatType ?? "THREAT_MATCH");
      return {
        status: "checked_flagged",
        notes: `External threat-intelligence provider flagged this URL (${threats.join(", ")}).`,
        flaggedThreats: threats,
      };
    }

    return {
      status: "checked_clean",
      notes:
        "No active matches found in external threat-intelligence list at check time. Newly created phishing sites may still be unlisted.",
      flaggedThreats: [],
    };
  } catch {
    return {
      status: "check_failed",
      notes: "External threat-intelligence lookup timed out or failed; heuristic inspection remains active.",
      flaggedThreats: [],
    };
  } finally {
    clearTimeout(timer);
  }
}
