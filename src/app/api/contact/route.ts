import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { forwardContactInquiry } from "@/lib/server/contact-adapter";
import { consumeSlidingWindowLimit, getClientIp } from "@/lib/server/request";
import { appendJsonRecord } from "@/lib/server/storage";
import { contactInquirySchema } from "@/lib/server/validation";

const CONTACT_WINDOW_MS = 10 * 60 * 1000;
const MAX_CONTACT_SUBMISSIONS_PER_IP = 5;

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = contactInquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          message: firstIssue?.message || "Please check your inquiry fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Silent honeypot success for bots
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your inquiry has been received.",
      });
    }

    const rate = await consumeSlidingWindowLimit({
      storeFile: "contact-rate-limits.json",
      key: `contact:${getClientIp(request)}`,
      maxHits: MAX_CONTACT_SUBMISSIONS_PER_IP,
      windowMs: CONTACT_WINDOW_MS,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many inquiries submitted recently. Please try again in a few minutes.",
        },
        { status: 429 }
      );
    }

    const record = {
      id: crypto.randomUUID(),
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      service: parsed.data.service,
      message: parsed.data.message,
      submittedAt: new Date().toISOString(),
    };

    const persisted = await appendJsonRecord("contact-inquiries.json", record);
    const delivery = await forwardContactInquiry(record);

    return NextResponse.json({
      ok: true,
      id: record.id,
      deliveryMode: delivery.mode,
      persisted,
      message:
        delivery.mode === "webhook"
          ? "Thank you for contacting Startedge. Our team has received your inquiry and will reply shortly."
          : process.env.NODE_ENV === "production"
            ? "Thank you for contacting Startedge. Your inquiry was validated and logged (configure CONTACT_WEBHOOK_URL for live CRM forwarding)."
            : "Thank you for contacting Startedge. Your inquiry was saved locally in development mode (no live CRM/email webhook is configured in this environment).",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process your inquiry right now." },
      { status: 500 }
    );
  }
}
