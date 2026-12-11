import { appendSinkLog } from "@/lib/server/storage";
import { maskPhoneNumber } from "@/lib/server/phone";

export interface SmsDispatchResult {
  dispatched: boolean;
  mode: "live-provider" | "development" | "local-sink" | "unconfigured";
  devCode?: string;
  error?: string;
}

export async function dispatchOtpSms(params: {
  phone: string;
  code: string;
  challengeId: string;
}): Promise<SmsDispatchResult> {
  const apiUrl = process.env.SMS_API_URL;
  const apiKey = process.env.SMS_API_KEY;

  if (apiUrl && apiKey) {
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          to: params.phone,
          message: `Your Startedge Blood Community verification code is ${params.code}. It expires in 5 minutes.`,
        }),
      });

      if (!response.ok) {
        return {
          dispatched: false,
          mode: "live-provider",
          error: "Unable to dispatch verification SMS right now. Please try again.",
        };
      }

      return { dispatched: true, mode: "live-provider" };
    } catch {
      return {
        dispatched: false,
        mode: "live-provider",
        error: "Unable to reach verification SMS provider. Please try again.",
      };
    }
  }

  const isDev = process.env.NODE_ENV === "development";
  const isLocalSink = process.env.SMS_ADAPTER_MODE === "local-sink";

  if (isDev || isLocalSink) {
    const masked = maskPhoneNumber(params.phone);
    await appendSinkLog(
      JSON.stringify({
        challengeId: params.challengeId,
        maskedPhone: masked,
        code: params.code,
        sentAt: new Date().toISOString(),
        mode: isDev ? "development" : "local-sink",
      })
    );

    if (isDev) {
      console.info(
        `[Startedge Dev SMS Adapter] OTP for ${masked} (challenge ${params.challengeId}): ${params.code}`
      );
      return {
        dispatched: true,
        mode: "development",
        devCode: params.code,
      };
    }

    return {
      dispatched: true,
      mode: "local-sink",
    };
  }

  return {
    dispatched: false,
    mode: "unconfigured",
    error:
      "SMS verification provider credentials are not configured yet. Please contact support or configure SMS_API_URL/SMS_API_KEY.",
  };
}
