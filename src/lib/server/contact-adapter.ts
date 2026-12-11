export interface ContactDeliveryResult {
  mode: "webhook" | "development-store";
}

export async function forwardContactInquiry(payload: {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  submittedAt: string;
}): Promise<ContactDeliveryResult> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return { mode: "webhook" };
    } catch {
      // Fallback already persisted locally in JSON record
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info(
      `[Startedge Dev Contact Adapter] Saved inquiry ${payload.id} from ${payload.email} (${payload.service}). Configure CONTACT_WEBHOOK_URL for live CRM forwarding.`
    );
  }

  return { mode: "development-store" };
}
