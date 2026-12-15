import { z } from "zod";
import { SALEM_AREA_OPTIONS, SERVICE_TYPE_OPTIONS } from "@/config/business";

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_FAULT_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

export const leadPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be under 80 characters."),
  phone: z
    .string()
    .trim()
    .transform((val) => normalizeIndianPhone(val))
    .refine((val) => INDIAN_MOBILE_REGEX.test(val), {
      message: "Enter a valid 10-digit Indian mobile number starting with 6–9.",
    }),
  area: z.enum(SALEM_AREA_OPTIONS, {
    message: "Please select your Salem locality.",
  }),
  serviceType: z.enum(SERVICE_TYPE_OPTIONS, {
    message: "Please select the required electrical service.",
  }),
  details: z
    .string()
    .trim()
    .max(500, "Notes must be under 500 characters.")
    .optional()
    .default(""),
  honeypot: z.string().max(0).optional().default(""),
  turnstileToken: z.string().optional().default(""),
  pagePath: z.string().max(200).optional().default("/"),
});

export type LeadPayloadInput = z.input<typeof leadPayloadSchema>;
export type LeadPayload = z.output<typeof leadPayloadSchema>;

/**
 * Verify magic bytes for JPEG, PNG, and WebP uploads on the server.
 */
export function hasValidImageMagicBytes(buffer: Uint8Array): boolean {
  if (buffer.length < 12) return false;

  // JPEG: FF D8 FF
  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  const isPng =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a;
  // WebP: RIFF....WEBP
  const isWebp =
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50;

  return isJpeg || isPng || isWebp;
}
