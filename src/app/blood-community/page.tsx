import type { Metadata } from "next";
import { Suspense } from "react";
import { BloodCommunityPageClient } from "@/components/blood/BloodCommunityPageClient";

export const metadata: Metadata = {
  title: "Blood Community",
  description:
    "Join Startedge Blood Community to submit verified blood requests or register as a donor in Dhaka and across Bangladesh.",
};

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
