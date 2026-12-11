import crypto from "node:crypto";
import { maskPhoneNumber } from "@/lib/server/phone";
import { readJsonStore, writeJsonStore } from "@/lib/server/storage";

const CHALLENGE_STORE_FILE = "otp-challenges.json";
const RATE_LIMIT_FILE = "otp-rate-limits.json";
const OTP_TTL_MS = 5 * 60 * 1000;
const RESEND_COOLDOWN_MS = 30 * 1000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_SENDS_PER_PHONE = 3;
const MAX_SENDS_PER_IP = 10;
const MAX_VERIFY_ATTEMPTS = 5;

export interface PendingBloodPayload {
  flow: "request" | "donor";
  data: Record<string, unknown>;
}

interface StoredOtpChallenge {
  id: string;
  phone: string;
  salt: string;
  codeHash: string;
  payload: PendingBloodPayload;
  createdAt: number;
  lastSentAt: number;
  expiresAt: number;
  attempts: number;
  verified: boolean;
}

interface RateLimitEntry {
  key: string;
  timestamps: number[];
}

function getOtpSecret(): string {
  return (
    process.env.OTP_HMAC_SECRET ||
    "startedge-dev-only-otp-hmac-secret-override-in-prod"
  );
}

function hashOtpCode(code: string, salt: string): string {
  return crypto
    .createHmac("sha256", getOtpSecret())
    .update(`${salt}:${code}`)
    .digest("hex");
}

function generateSixDigitCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

async function checkAndRecordRateLimit(
  phone: string,
  ip: string
): Promise<{ allowed: boolean; retryAfterSeconds?: number; message?: string }> {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const entries = await readJsonStore<RateLimitEntry>(RATE_LIMIT_FILE);

  const phoneKey = `phone:${phone}`;
  const ipKey = `ip:${ip || "unknown"}`;

  const prune = (key: string) => {
    const found = entries.find((entry) => entry.key === key);
    return (found?.timestamps ?? []).filter((ts) => ts > cutoff);
  };

  const phoneHits = prune(phoneKey);
  const ipHits = prune(ipKey);

  if (phoneHits.length >= MAX_SENDS_PER_PHONE) {
    const oldest = Math.min(...phoneHits);
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000)
    );
    return {
      allowed: false,
      retryAfterSeconds,
      message: `Too many verification codes requested for this number. Please try again in ${Math.ceil(retryAfterSeconds / 60)} minute(s).`,
    };
  }

  if (ipHits.length >= MAX_SENDS_PER_IP) {
    return {
      allowed: false,
      retryAfterSeconds: 60,
      message: "Too many verification requests from your connection. Please try again shortly.",
    };
  }

  phoneHits.push(now);
  ipHits.push(now);

  const updated = entries.filter(
    (entry) => entry.key !== phoneKey && entry.key !== ipKey
  );
  updated.push({ key: phoneKey, timestamps: phoneHits });
  updated.push({ key: ipKey, timestamps: ipHits });

  await writeJsonStore(RATE_LIMIT_FILE, updated);
  return { allowed: true };
}

export async function createOtpChallenge(params: {
  phone: string;
  ip: string;
  payload: PendingBloodPayload;
}): Promise<
  | {
      ok: true;
      challengeId: string;
      code: string;
      maskedPhone: string;
      expiresInSeconds: number;
      resendAvailableInSeconds: number;
    }
  | { ok: false; status: number; message: string; retryAfterSeconds?: number }
> {
  const rate = await checkAndRecordRateLimit(params.phone, params.ip);
  if (!rate.allowed) {
    return {
      ok: false,
      status: 429,
      message: rate.message || "Too many OTP requests.",
      retryAfterSeconds: rate.retryAfterSeconds,
    };
  }

  const now = Date.now();
  const challenges = (await readJsonStore<StoredOtpChallenge>(CHALLENGE_STORE_FILE)).filter(
    (c) => c.expiresAt > now && !c.verified
  );

  const challengeId = crypto.randomUUID();
  const salt = crypto.randomBytes(16).toString("hex");
  const code = generateSixDigitCode();

  challenges.push({
    id: challengeId,
    phone: params.phone,
    salt,
    codeHash: hashOtpCode(code, salt),
    payload: params.payload,
    createdAt: now,
    lastSentAt: now,
    expiresAt: now + OTP_TTL_MS,
    attempts: 0,
    verified: false,
  });

  await writeJsonStore(CHALLENGE_STORE_FILE, challenges);

  return {
    ok: true,
    challengeId,
    code,
    maskedPhone: maskPhoneNumber(params.phone),
    expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
    resendAvailableInSeconds: Math.floor(RESEND_COOLDOWN_MS / 1000),
  };
}

export async function refreshOtpChallenge(params: {
  challengeId: string;
  ip: string;
}): Promise<
  | {
      ok: true;
      challengeId: string;
      phone: string;
      code: string;
      maskedPhone: string;
      expiresInSeconds: number;
      resendAvailableInSeconds: number;
    }
  | { ok: false; status: number; message: string; retryAfterSeconds?: number }
> {
  const now = Date.now();
  const challenges = await readJsonStore<StoredOtpChallenge>(CHALLENGE_STORE_FILE);
  const existing = challenges.find((c) => c.id === params.challengeId && !c.verified);

  if (!existing || existing.expiresAt <= now) {
    return {
      ok: false,
      status: 404,
      message: "Verification session expired. Please submit your form details again.",
    };
  }

  const elapsedSinceSend = now - existing.lastSentAt;
  if (elapsedSinceSend < RESEND_COOLDOWN_MS) {
    const waitSeconds = Math.ceil((RESEND_COOLDOWN_MS - elapsedSinceSend) / 1000);
    return {
      ok: false,
      status: 429,
      message: `Please wait ${waitSeconds}s before requesting another code.`,
      retryAfterSeconds: waitSeconds,
    };
  }

  const rate = await checkAndRecordRateLimit(existing.phone, params.ip);
  if (!rate.allowed) {
    return {
      ok: false,
      status: 429,
      message: rate.message || "Too many OTP requests.",
      retryAfterSeconds: rate.retryAfterSeconds,
    };
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const code = generateSixDigitCode();

  existing.salt = salt;
  existing.codeHash = hashOtpCode(code, salt);
  existing.lastSentAt = now;
  existing.expiresAt = now + OTP_TTL_MS;
  existing.attempts = 0;

  await writeJsonStore(CHALLENGE_STORE_FILE, challenges);

  return {
    ok: true,
    challengeId: existing.id,
    phone: existing.phone,
    code,
    maskedPhone: maskPhoneNumber(existing.phone),
    expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
    resendAvailableInSeconds: Math.floor(RESEND_COOLDOWN_MS / 1000),
  };
}

export async function verifyOtpChallenge(params: {
  challengeId: string;
  code: string;
}): Promise<
  | {
      ok: true;
      phone: string;
      payload: PendingBloodPayload;
    }
  | { ok: false; status: number; message: string }
> {
  const now = Date.now();
  const challenges = await readJsonStore<StoredOtpChallenge>(CHALLENGE_STORE_FILE);
  const challenge = challenges.find((c) => c.id === params.challengeId);

  if (!challenge || challenge.verified) {
    return {
      ok: false,
      status: 404,
      message: "Verification session is invalid or already used.",
    };
  }

  if (challenge.expiresAt <= now) {
    return {
      ok: false,
      status: 410,
      message: "Your verification code has expired. Please request a new code.",
    };
  }

  if (challenge.attempts >= MAX_VERIFY_ATTEMPTS) {
    return {
      ok: false,
      status: 429,
      message:
        "Too many incorrect verification attempts. Please request a new OTP or restart.",
    };
  }

  const candidateHash = hashOtpCode(params.code, challenge.salt);
  const expectedBuf = Buffer.from(challenge.codeHash, "hex");
  const candidateBuf = Buffer.from(candidateHash, "hex");
  const matches =
    expectedBuf.length === candidateBuf.length &&
    crypto.timingSafeEqual(expectedBuf, candidateBuf);

  if (!matches) {
    challenge.attempts += 1;
    await writeJsonStore(CHALLENGE_STORE_FILE, challenges);
    const remaining = Math.max(0, MAX_VERIFY_ATTEMPTS - challenge.attempts);
    return {
      ok: false,
      status: 400,
      message:
        remaining > 0
          ? `Incorrect verification code. ${remaining} attempt(s) remaining.`
          : "Too many incorrect attempts. Please request a new OTP.",
    };
  }

  challenge.verified = true;
  await writeJsonStore(CHALLENGE_STORE_FILE, challenges);

  return {
    ok: true,
    phone: challenge.phone,
    payload: challenge.payload,
  };
}
