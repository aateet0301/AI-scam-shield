import express, { type NextFunction, type Request, type Response } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import {
  EmailAnalysisRequestSchema,
  ImageAnalysisRequestSchema,
  MessageAnalysisRequestSchema,
  UrlAnalysisRequestSchema,
} from "../shared/schemas.ts";
import {
  analyzeEmailWorkflow,
  analyzeImageWorkflow,
  analyzeMessageWorkflow,
  analyzeUrlWorkflow,
} from "./analyzers/analyzeOrchestrator.ts";

export function createApp(options?: { isProduction?: boolean }) {
  const app = express();
  const isProd = options?.isProduction ?? process.env.NODE_ENV === "production";

  app.set("trust proxy", 1);
  app.disable("x-powered-by");

  app.use(
    helmet({
      frameguard: false,
      crossOriginEmbedderPolicy: false,
      crossOriginResourcePolicy: { policy: "cross-origin" },
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: isProd ? ["'self'"] : ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
          imgSrc: ["'self'", "data:", "blob:"],
          connectSrc: isProd ? ["'self'"] : ["'self'", "ws:", "wss:"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
        },
      },
    })
  );

  // Route-scoped JSON body size limits: tight 64KB cap on text/URL endpoints, 8MB only on image upload
  const textJsonParser = express.json({ limit: "64kb" });
  const imageJsonParser = express.json({ limit: "8mb" });

  const analyzeLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 40,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      error: "Rate limit reached. Please wait a minute before submitting another scan.",
    },
  });

  app.get("/api/health", (_req: Request, res: Response) => {
    const key = process.env.GEMINI_API_KEY?.trim();
    const aiConfigured = Boolean(key && key !== "MY_GEMINI_API_KEY" && key !== "YOUR_GEMINI_API_KEY");
    const safeBrowsingConfigured = Boolean(process.env.SAFE_BROWSING_API_KEY?.trim());
    res.json({
      status: "ok",
      aiConfigured,
      safeBrowsingConfigured,
      timestamp: new Date().toISOString(),
    });
  });

  app.post(
    "/api/analyze/message",
    analyzeLimiter,
    textJsonParser,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const parsed = MessageAnalysisRequestSchema.safeParse(req.body);
        if (!parsed.success) {
          res.status(400).json({
            error: parsed.error.issues[0]?.message ?? "Invalid message payload.",
          });
          return;
        }

        const result = await analyzeMessageWorkflow(parsed.data);
        res.json(result);
      } catch (err) {
        next(err);
      }
    }
  );

  app.post(
    "/api/analyze/email",
    analyzeLimiter,
    textJsonParser,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const parsed = EmailAnalysisRequestSchema.safeParse(req.body);
        if (!parsed.success) {
          res.status(400).json({
            error: parsed.error.issues[0]?.message ?? "Invalid email payload.",
          });
          return;
        }

        const result = await analyzeEmailWorkflow(parsed.data);
        res.json(result);
      } catch (err) {
        next(err);
      }
    }
  );

  app.post(
    "/api/analyze/url",
    analyzeLimiter,
    textJsonParser,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const parsed = UrlAnalysisRequestSchema.safeParse(req.body);
        if (!parsed.success) {
          res.status(400).json({
            error: parsed.error.issues[0]?.message ?? "Invalid URL payload.",
          });
          return;
        }

        const result = await analyzeUrlWorkflow(parsed.data);
        res.json(result);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unable to inspect URL.";
        if (message.includes("Invalid URL") || message.includes("hostname") || message.includes("parsed")) {
          res.status(400).json({ error: message });
          return;
        }
        next(err);
      }
    }
  );

  app.post(
    "/api/analyze/image",
    analyzeLimiter,
    imageJsonParser,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const parsed = ImageAnalysisRequestSchema.safeParse(req.body);
        if (!parsed.success) {
          res.status(400).json({
            error: parsed.error.issues[0]?.message ?? "Invalid screenshot upload.",
          });
          return;
        }

        const result = await analyzeImageWorkflow(parsed.data);
        res.json(result);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unable to process screenshot.";
        if (
          message.includes("base64") ||
          message.includes("signature") ||
          message.includes("MIME") ||
          message.includes("5 MB") ||
          message.includes("too small") ||
          message.includes("dimensions")
        ) {
          res.status(400).json({ error: message });
          return;
        }
        next(err);
      }
    }
  );

  // Safe JSON error handler — never exposes stack traces or internal environment secrets
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const status =
      typeof err === "object" && err !== null && "status" in err && typeof (err as { status: unknown }).status === "number"
        ? (err as { status: number }).status
        : 500;
    if (status === 413) {
      res.status(413).json({ error: "Submitted payload exceeds the maximum allowed request size." });
      return;
    }
    if (status === 400) {
      res.status(400).json({ error: "Malformed JSON request body." });
      return;
    }
    res.status(500).json({
      error: "An unexpected server error occurred while processing the analysis.",
    });
  });

  return app;
}
