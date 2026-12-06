import { PNG } from "pngjs";
import jpeg from "jpeg-js";
import jsQR from "jsqr";
import type { QrDecodedPayload } from "../../shared/schemas.ts";
import { inspectUrlStructure } from "./urlInspector.ts";

const MAX_DECODED_BYTES = 5 * 1024 * 1024; // 5 MB binary limit
const MAX_DIMENSION = 4096;

export interface VerifiedImageBuffer {
  buffer: Buffer;
  detectedMime: "image/png" | "image/jpeg";
}

/**
 * Strips optional data URI prefix, validates base64 size, and verifies magic bytes + PNG IHDR bounds.
 */
export function validateAndDecodeImageUpload(
  imageBase64: string,
  claimedMime: "image/png" | "image/jpeg" | "image/jpg"
): VerifiedImageBuffer {
  const stripped = imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/i, "").trim();
  if (!/^[A-Za-z0-9+/=]+$/.test(stripped)) {
    throw new Error("Invalid base64 image payload.");
  }

  const buffer = Buffer.from(stripped, "base64");
  if (buffer.length < 24) {
    throw new Error("Uploaded file is too small to be a valid image.");
  }
  if (buffer.length > MAX_DECODED_BYTES) {
    throw new Error("Uploaded image exceeds the 5 MB limit.");
  }

  const isPng =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a;

  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;

  if (!isPng && !isJpeg) {
    throw new Error("File signature does not match a valid PNG or JPEG image.");
  }

  if (isPng && claimedMime !== "image/png") {
    throw new Error("Image content is PNG, which does not match the declared MIME type.");
  }
  if (isJpeg && claimedMime === "image/png") {
    throw new Error("Image content is JPEG, which does not match the declared MIME type.");
  }

  // O(1) PNG header dimension check to defeat decompression bombs before pixel allocation
  if (isPng && buffer.length >= 24 && buffer.toString("ascii", 12, 16) === "IHDR") {
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    if (width === 0 || height === 0 || width > MAX_DIMENSION || height > MAX_DIMENSION) {
      throw new Error("PNG dimensions exceed safe processing limits (max 4096x4096).");
    }
  }

  return {
    buffer,
    detectedMime: isPng ? "image/png" : "image/jpeg",
  };
}

function analyzeQrPayload(raw: string): QrDecodedPayload {
  const trimmed = raw.trim().slice(0, 1500);
  const warnings: string[] = [];

  if (/^upi:\/\/pay/i.test(trimmed)) {
    warnings.push(
      "UPI payment QR code detected. Scanning a QR code and entering your UPI PIN always SENDS money out of your account — never scan a QR code to receive a refund, prize, or payment."
    );
    try {
      const parsed = new URL(trimmed);
      const pa = parsed.searchParams.get("pa");
      const pn = parsed.searchParams.get("pn");
      const am = parsed.searchParams.get("am");
      if (pa) warnings.push(`Payee UPI ID: ${pa}`);
      if (pn) warnings.push(`Payee Name: ${pn}`);
      if (am) warnings.push(`Pre-filled Amount: ₹${am}`);
    } catch {
      // Ignore malformed UPI params
    }
    return { raw: trimmed, type: "upi", warnings };
  }

  if (/^https?:\/\//i.test(trimmed) || /^www\./i.test(trimmed)) {
    const inspection = inspectUrlStructure(trimmed);
    if (inspection.indicators.length > 0) {
      for (const ind of inspection.indicators.slice(0, 4)) {
        warnings.push(`${ind.name}: ${ind.explanation}`);
      }
    } else {
      warnings.push("QR code opens an external web URL. Verify the domain before signing in.");
    }
    return { raw: trimmed, type: "url", warnings };
  }

  return {
    raw: trimmed,
    type: "text",
    warnings: ["Plain text or custom command encoded in QR image."],
  };
}

export function tryDecodeQrFromImage(
  buffer: Buffer,
  mimeType: "image/png" | "image/jpeg"
): QrDecodedPayload[] {
  try {
    let width = 0;
    let height = 0;
    let rgba: Uint8ClampedArray;

    if (mimeType === "image/png") {
      const parsed = PNG.sync.read(buffer);
      width = parsed.width;
      height = parsed.height;
      if (width > MAX_DIMENSION || height > MAX_DIMENSION || width * height > MAX_DIMENSION * MAX_DIMENSION) {
        return [];
      }
      rgba = new Uint8ClampedArray(parsed.data);
    } else {
      const parsed = jpeg.decode(buffer, { useTArray: true, maxResolutionInMP: 16 });
      width = parsed.width;
      height = parsed.height;
      if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
        return [];
      }
      rgba = new Uint8ClampedArray(parsed.data);
    }

    const qr = jsQR(rgba, width, height, { inversionAttempts: "attemptBoth" });
    if (!qr?.data) {
      return [];
    }

    return [analyzeQrPayload(qr.data)];
  } catch {
    return [];
  }
}
