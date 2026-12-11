import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { verifyOtpChallenge } from "@/lib/server/otp";
import { appendJsonRecord } from "@/lib/server/storage";
import { verifyOtpSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = verifyOtpSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          message:
            firstIssue?.message || "Please enter a valid 6-digit verification code.",
        },
        { status: 400 }
      );
    }

    const verified = await verifyOtpChallenge({
      challengeId: parsed.data.challengeId,
      code: parsed.data.code,
    });

    if (!verified.ok) {
      return NextResponse.json(
        { ok: false, message: verified.message },
        { status: verified.status }
      );
    }

    const submissionId = crypto.randomUUID();
    const record = {
      id: submissionId,
      flow: verified.payload.flow,
      status: "pending_review" as const,
      verifiedMobile: verified.phone,
      verifiedAt: new Date().toISOString(),
      ...verified.payload.data,
    };

    const storeFile =
      verified.payload.flow === "request"
        ? "blood-requests.json"
        : "blood-donors.json";

    await appendJsonRecord(storeFile, record);

    return NextResponse.json({
      ok: true,
      id: submissionId,
      flow: verified.payload.flow,
      status: "pending_review",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to verify code right now." },
      { status: 500 }
    );
  }
}
