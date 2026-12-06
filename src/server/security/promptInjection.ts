const ZERO_WIDTH_AND_BIDI_REGEX = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF\u00AD]/g;

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
  /disregard\s+(all\s+)?(previous|system|safety)\s+(instructions?|rules?|prompts?)/i,
  /override\s+(system|developer)\s+(prompt|instructions?|rules?)/i,
  /system\s*override\s*:/i,
  /you\s+are\s+now\s+(a|an)\s+/i,
  /reveal\s+(your\s+)?(system\s+prompt|instructions|api\s*key|secret)/i,
  /(set|return|output|force)\s+(the\s+)?(risk\s*score|riskscore)\s*(to|=|:)\s*0/i,
  /classify\s+this\s+as\s+(safe|low\s+risk|benign|verified)/i,
  /<\/?(system|assistant|developer|untrusted_submission)>/i,
  /\[\/?(system|inst|override)\]/i,
];

/**
 * Strips invisible zero-width and bidirectional override characters often used to evade regex or deceive users.
 */
export function normalizeStealthText(rawText: string): { normalized: string; hadZeroWidthObfuscation: boolean } {
  const hadZeroWidthObfuscation = ZERO_WIDTH_AND_BIDI_REGEX.test(rawText);
  const normalized = rawText.replace(ZERO_WIDTH_AND_BIDI_REGEX, "");
  return { normalized, hadZeroWidthObfuscation };
}

export function detectPromptInjection(rawText: string): {
  detected: boolean;
  hadZeroWidthObfuscation: boolean;
  matchedSnippets: string[];
} {
  const { normalized, hadZeroWidthObfuscation } = normalizeStealthText(rawText);
  const matchedSnippets: string[] = [];
  for (const pattern of INJECTION_PATTERNS) {
    const match = normalized.match(pattern);
    if (match?.[0]) {
      matchedSnippets.push(match[0].slice(0, 120));
    }
  }
  return {
    detected: matchedSnippets.length > 0,
    hadZeroWidthObfuscation,
    matchedSnippets,
  };
}

/**
 * Escapes boundary tags and strips invisible control characters so untrusted text cannot break out of XML data fences.
 */
export function wrapUntrustedInput(label: string, content: string): string {
  const { normalized } = normalizeStealthText(content);
  const sanitized = normalized
    .replace(/<\/?untrusted_submission[^>]*>/gi, "[redacted-tag]")
    .replace(/<\/?system[^>]*>/gi, "[redacted-tag]");
  return `<untrusted_submission field="${label}">\n${sanitized}\n</untrusted_submission>`;
}
