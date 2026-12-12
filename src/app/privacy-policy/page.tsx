import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PRIVACY_POLICY_DATA } from "@/data/legal";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Startedge collects, uses, protects, and handles information submitted through our website and blood community.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title={PRIVACY_POLICY_DATA.title}
      lastUpdated={PRIVACY_POLICY_DATA.lastUpdated}
      sections={PRIVACY_POLICY_DATA.sections}
    />
  );
}
