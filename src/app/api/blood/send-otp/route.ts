import { NextResponse } from "next/server";
import { createOtpChallenge, refreshOtpChallenge } from "@/lib/server/otp";
import { normalizeBangladeshMobile } from "@/lib/server/phone";
import { dispatchOtpSms } from "@/lib/server/sms-adapter";
import { resendOtpSchema, sendOtpSchema } from "@/lib/server/validation";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    const ip = getClientIp(request);

    // Resend existing challenge branch
    if ("challengeId" in body && !("flow" in body)) {
      const parsedResend = resendOtpSchema.safeParse(body);
      if (!parsedResend.success) {
        return NextResponse.json(
          { ok: false, message: "Invalid verification session." },
          { status: 400 }
        );
      }

      const refreshed = await refreshOtpChallenge({
        challengeId: parsedResend.data.challengeId,
        ip,
      });

      if (!refreshed.ok) {
        return NextResponse.json(
          {
            ok: false,
            message: refreshed.message,
            retryAfterSeconds: refreshed.retryAfterSeconds,
          },
          { status: refreshed.status }
        );
      }

      const sms = await dispatchOtpSms({
        phone: refreshed.phone,
        code: refreshed.code,
        challengeId: refreshed.challengeId,
      });

      if (!sms.dispatched) {
        return NextResponse.json(
          { ok: false, message: sms.error || "Unable to resend verification code." },
          { status: 503 }
        );
      }

      return NextResponse.json({
        ok: true,
        challengeId: refreshed.challengeId,
        maskedPhone: refreshed.maskedPhone,
        expiresInSeconds: refreshed.expiresInSeconds,
        resendAvailableInSeconds: refreshed.resendAvailableInSeconds,
        deliveryMode: sms.mode,
        ...(sms.devCode ? { devOtpPreview: sms.devCode } : {}),
      });
    }

    // New challenge branch
    const parsed = sendOtpSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          message: firstIssue?.message || "Please check all required fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json(
        { ok: false, message: "Request blocked." },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeBangladeshMobile(parsed.data.mobile);
    if (!normalizedPhone) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please enter a valid Bangladeshi mobile number (e.g. 017XXXXXXXX).",
        },
        { status: 400 }
      );
    }

    const { flow, website: _honeypot, consent: _consent, ...formFields } = parsed.data;
    void _honeypot;
    void _consent;

    const challenge = await createOtpChallenge({
      phone: normalizedPhone,
      ip,
      payload: {
        flow,
        data: formFields,
      },
    });

    if (!challenge.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: challenge.message,
          retryAfterSeconds: challenge.retryAfterSeconds,
        },
        { status: challenge.status }
      );
    }

    const sms = await dispatchOtpSms({
      phone: normalizedPhone,
      code: challenge.code,
      challengeId: challenge.challengeId,
    });

    if (!sms.dispatched) {
      return NextResponse.json(
        { ok: false, message: sms.error || "Unable to send verification code." },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      challengeId: challenge.challengeId,
      maskedPhone: challenge.maskedPhone,
      expiresInSeconds: challenge.expiresInSeconds,
      resendAvailableInSeconds: challenge.resendAvailableInSeconds,
      deliveryMode: sms.mode,
      ...(sms.devCode ? { devOtpPreview: sms.devCode } : {}),
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to initiate OTP verification right now." },
      { status: 500 }
    );
  }
}
