import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { BloodCommunityPageClient } from "@/components/blood/BloodCommunityPageClient";

export const metadata: Metadata = pageMetadata({
  title: "Blood Community — Find & Donate Blood in Bangladesh",
  description:
    "Join Startedge Blood Community to submit verified blood requests or register as a donor in Dhaka and across Bangladesh.",
  path: "/blood-community",
  image: "/images/blood-hero-ribbon.png",
});

function BloodCommunityFallback() {
  return (
    <div className="container-page py-[80px]">
      <div className="h-[520px] rounded-[24px] bg-[#fafafa] animate-pulse" />
    </div>
  );
}

export default function BloodCommunityPage() {
  return (
    <Suspense fallback={<BloodCommunityFallback />}>
      <BloodCommunityPageClient />
    </Suspense>
  );
}
