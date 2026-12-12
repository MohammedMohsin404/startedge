import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { TERMS_AND_CONDITIONS_DATA } from "@/data/legal";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing website usage, project agreements, intellectual property, and services provided by Startedge.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <LegalDocument
      title={TERMS_AND_CONDITIONS_DATA.title}
      lastUpdated={TERMS_AND_CONDITIONS_DATA.lastUpdated}
      sections={TERMS_AND_CONDITIONS_DATA.sections}
    />
  );
}
