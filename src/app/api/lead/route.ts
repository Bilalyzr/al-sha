import { NextResponse } from "next/server";
import { BUSINESS } from "@/config/business";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_FAULT_PHOTO_BYTES,
  hasValidImageMagicBytes,
  leadPayloadSchema,
} from "@/lib/validation";

interface RateBucket {
  timestamps: number[];
}

const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRateStore = new Map<string, RateBucket>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = ipRateStore.get(ip) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (bucket.timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRateStore.set(ip, bucket);
    return true;
  }

  bucket.timestamps.push(now);
  ipRateStore.set(ip, bucket);
  return false;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Graceful local/dev fallback when Turnstile secret is not configured
    return true;
  }
  if (!token) return false;

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      }
    );
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

async function dispatchNotifications(lead: {
  name: string;
  phone: string;
  area: string;
  serviceType: string;
  details: string;
  pagePath: string;
  hasPhoto: boolean;
}) {
  const summaryText = [
    `New Lead — ${BUSINESS.name}`,
    `Name: ${lead.name}`,
    `Phone: +91 ${lead.phone}`,
    `Area: ${lead.area}`,
    `Service: ${lead.serviceType}`,
    lead.details ? `Notes: ${lead.details}` : null,
    `Photo attached: ${lead.hasPhoto ? "Yes" : "No"}`,
    `Page: ${lead.pagePath}`,
  ]
    .filter(Boolean)
    .join("\n");

  // 1. Resend Email Adapter (optional env var)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Al-Sha Leads <onboarding@resend.dev>",
        to: [BUSINESS.email],
        subject: `[Salem Lead] ${lead.serviceType} — ${lead.area}`,
        text: summaryText,
      }),
    }).catch((err) => {
      console.error("[lead/resend] delivery error:", err);
    });
  }

  // 2. Telegram Alert Adapter (optional env vars)
  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;
  if (tgToken && tgChatId) {
    await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: tgChatId,
        text: summaryText,
      }),
    }).catch((err) => {
      console.error("[lead/telegram] delivery error:", err);
    });
  }

  if (!resendKey && !tgToken) {
    console.info("[lead/dev-fallback]\n" + summaryText);
  }
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "127.0.0.1";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Please wait a few minutes or call ${BUSINESS.phoneDisplay}.`,
      },
      { status: 429 }
    );
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let rawFields: Record<string, unknown> = {};
    let photoFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      rawFields = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        area: formData.get("area"),
        serviceType: formData.get("serviceType"),
        details: formData.get("details") ?? "",
        honeypot: formData.get("honeypot") ?? "",
        turnstileToken: formData.get("turnstileToken") ?? "",
        pagePath: formData.get("pagePath") ?? "/",
      };
      const maybeFile = formData.get("faultPhoto");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        photoFile = maybeFile;
      }
    } else {
      rawFields = (await request.json()) as Record<string, unknown>;
    }

    const parsed = leadPayloadSchema.safeParse(rawFields);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid submission fields.",
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.honeypot) {
      return NextResponse.json({ ok: true });
    }

    // Turnstile verification
    const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, error: "Security verification failed. Please retry." },
        { status: 403 }
      );
    }

    // Fault photo validation (MIME + Size + Magic Bytes)
    if (photoFile) {
      if (
        !ALLOWED_IMAGE_MIME_TYPES.includes(
          photoFile.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
        )
      ) {
        return NextResponse.json(
          { ok: false, error: "Invalid image format. Use JPG, PNG, or WebP." },
          { status: 400 }
        );
      }
      if (photoFile.size > MAX_FAULT_PHOTO_BYTES) {
        return NextResponse.json(
          { ok: false, error: "Image exceeds 5 MB limit." },
          { status: 400 }
        );
      }
      const bytes = new Uint8Array(await photoFile.arrayBuffer());
      if (!hasValidImageMagicBytes(bytes)) {
        return NextResponse.json(
          { ok: false, error: "Uploaded file failed image signature check." },
          { status: 400 }
        );
      }
    }

    await dispatchNotifications({
      name: parsed.data.name,
      phone: parsed.data.phone,
      area: parsed.data.area,
      serviceType: parsed.data.serviceType,
      details: parsed.data.details,
      pagePath: parsed.data.pagePath,
      hasPhoto: Boolean(photoFile),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unable to process request. Please call ${BUSINESS.phoneDisplay}.`,
      },
      { status: 500 }
    );
  }
}
