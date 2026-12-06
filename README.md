# AI Scam Shield

**Detect. Explain. Prevent. A Safer Digital Tomorrow.**

AI Scam Shield is a full-stack cybersecurity web application built for **HACK2SKILL Prompt Wars**. It inspects suspicious SMS/WhatsApp messages, emails, URLs, and screenshots—explaining the evidence behind every assessment in plain language with a 0–100 indicative risk score and actionable next steps.

---

## Core Features

1. **Four Analysis Modes**
   - **Message Analysis**: Detects urgency coercion, OTP/PIN harvesting, advance-fee job scams, unrealistic investment pitches, lottery traps, and embedded links.
   - **Email Analysis**: Evaluates sender-domain spoofing (e.g., brand claims from free webmail), subject-line intimidation, risky attachment extensions (`.html`, `.zip`, `.exe`), and body links.
   - **SSRF-Safe URL Analysis**: Parses URL structure locally without ever fetching the submitted destination—detecting brand lookalikes/typosquatting, Punycode (`xn--`), raw IP hostnames, private/loopback addresses, URL shorteners, and high-abuse TLDs. Supports optional server-side Google Safe Browsing v4 reputation lookup when `SAFE_BROWSING_API_KEY` is configured.
   - **Multimodal Screenshot & QR Analysis**: Validates PNG/JPEG uploads via file magic bytes, extracts visible text and fraud clues via Gemini multimodal vision, and decodes embedded QR codes (`upi://` payment traps or web URLs) using pure-JS decoding (`jsqr`).
2. **Gemini AI + Deterministic Rule-Based Fallback**
   - Uses `@google/genai` (`gemini-4-hydrogen`) strictly on the server with Zod output validation, timeout/retry handling, and prompt-injection delimiters.
   - Automatically falls back to the deterministic rule engine if the AI service is unavailable or unconfigured—always labeling the engine transparently.
3. **Interactive Demonstration Mode**
   - Six preloaded scenarios (bank suspension SMS, fake job fee, crypto ROI scam, phishing email, normal team message, lookalike banking URL) that execute through the live backend API.
4. **Private Browser Dashboard & Scam Education Center**
   - Real browser-only `localStorage` history with search, risk/mode filters, report export (Copy, JSON, Print/PDF), privacy pause toggle, and delete/clear controls.
   - Twelve interactive scam education playbooks plus a 6-question defense quiz.
   - Bilingual **English / Hindi** interface toggle and **Dark / Light** theme toggle.

---

## Security Protections

- **Server-Side Secrets**: `GEMINI_API_KEY` and optional `SAFE_BROWSING_API_KEY` are accessed exclusively on the server and never bundled into client JavaScript.
- **No Arbitrary Backend URL Fetching**: Prevents SSRF and tracking triggers by inspecting URL syntax locally and blocking private/link-local ranges (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`).
- **Prompt Injection Defense**: Wraps untrusted submissions in `<untrusted_submission>` tags and detects instruction-override attempts.
- **Strict Input & Output Validation**: Zod schemas validate every API request and AI JSON response before rendering.
- **HTTP Hardening & Rate Limiting**: Helmet security headers + Content Security Policy, 5 MB image magic-byte verification, and per-IP rate limiting on `/api/analyze/*`.

---

## Architecture

- `server.ts` — Express server entry point (Port 3000) serving Vite middlewares in dev and `dist/` in production.
- `api/index.ts` & `vercel.json` — Serverless API adapter and routing configuration for Vercel deployment.
- `src/server/app.ts` — Express API routes (`GET /api/health`, `POST /api/analyze/message`, `email`, `url`, `image`).
- `src/server/ai/geminiService.ts` — Server-side `@google/genai` integration with structured `responseSchema`.
- `src/server/analyzers/ruleBasedAnalyzer.ts` — Deterministic rule engine and bilingual fallback.
- `src/server/security/` — `urlInspector.ts`, `promptInjection.ts`, `qrDecoder.ts`.
- `src/shared/schemas.ts` — Shared Zod schemas and risk level thresholds.
- `src/components/` — Modular React + Tailwind CSS + Motion UI (`LandingPage`, `AnalyzerWorkspace`, `RiskGauge`, `AnalysisReport`, `DashboardView`, `EducationCenter`).
- `tests/securityAndAnalyzer.test.ts` — Vitest unit and Express API integration test suite.

---

## Local Setup & Testing

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and add your Gemini API key:
```bash
cp .env.example .env
```
- `GEMINI_API_KEY`: Obtain from Google AI Studio.
- `SAFE_BROWSING_API_KEY` *(optional)*: Google Safe Browsing v4 API key for external URL reputation lookups.

### 3. Run Locally
```bash
npm run dev
```
Open `http://localhost:3000`.

### 4. Run Tests, Typecheck & Production Build
```bash
npm test
npm run lint
npm run build
```

---

## Deploying to Vercel

1. Push the repository to GitHub (ensure `.env` is ignored and never committed).
2. In the Vercel dashboard, click **Add New Project** and import your GitHub repository.
3. Configure **Environment Variables** in Vercel Project Settings:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `SAFE_BROWSING_API_KEY` = *(optional)* your Safe Browsing v4 API key
4. Leave the build settings matching `vercel.json` (`npm run build`, output directory `dist`).
5. Click **Deploy** and test `/api/health` plus the Analyzer modes on your live `https://*.vercel.app` URL.

---

## Limitations & Disclaimer

- Risk scores (`0–100`) are **indicative assessments**, not legal proof of fraud or guaranteed safety.
- External URL threat-intelligence checks require `SAFE_BROWSING_API_KEY`; without it, URL checks are clearly labeled as local structural heuristics.
- AI Scam Shield is an educational and assistance tool, not a substitute for official fraud investigation or law enforcement reporting.
