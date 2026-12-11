/**
 * Validates and normalizes Bangladeshi mobile numbers into E.164 format (+8801XXXXXXXXX).
 */
export function normalizeBangladeshMobile(raw: string): string | null {
  const compact = raw.replace(/[\s\-().]/g, "");
  let normalized = compact;

  if (compact.startsWith("+880")) {
    normalized = compact.slice(1);
  } else if (compact.startsWith("01")) {
    normalized = `88${compact}`;
  }

  if (!/^8801[3-9]\d{8}$/.test(normalized)) {
    return null;
  }

  return `+${normalized}`;
}

export function maskPhoneNumber(e164: string): string {
  if (e164.length < 10) return "••••";
  return `${e164.slice(0, 6)}••••${e164.slice(-3)}`;
}
