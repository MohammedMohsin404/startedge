export type PricingTabKey = "development" | "marketing";

export interface PricingPlan {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceDisplay: string;
  ctaLabel: string;
  features: string[];
  variant: "dark" | "light";
  /**
   * Owner confirmation note for the Figma discrepancy on the Professional tier
   * where node 41:636 displays ৳15,000 and button 41:662 displays ৳35,000.
   */
  priceDiscrepancyNote?: string;
}

export const PRICING_SECTION = {
  eyebrow: "Pricing Plans",
  heading: "Choose the Right Solution for Your Business",
  subtitle: "Flexible pricing designed to fit businesses of every size.",
  tabs: [
    { id: "development" as const, label: "Development" },
    { id: "marketing" as const, label: "Marketing" },
  ],
  /**
   * Flagged for owner decision:
   * Figma node 41:636 has "৳15,000" while button 41:662 has "৳35,000".
   * Updating this single constant updates both the card and documentation cleanly.
   */
  confirmedProfessionalPrice: "৳35,000",
  developmentPlans: [
    {
      id: "basic",
      slug: "basic",
      name: "Basic",
      description: "Ideal for startups & small businesses.",
      priceDisplay: "৳15,000",
      ctaLabel: "Get started",
      variant: "dark",
      features: [
        "5 Pages",
        "Responsive Design",
        "Contact Form",
        "Basic SEO",
        "1 Month Support",
      ],
    },
    {
      id: "professional",
      slug: "professional",
      name: "Professional",
      description: "Designed for growing businesses.",
      priceDisplay: "৳35,000",
      ctaLabel: "Get started — ৳35,000",
      variant: "light",
      priceDiscrepancyNote:
        "Owner confirmation pending: Figma shows ৳15,000 in header and ৳35,000 in CTA button.",
      features: [
        "Up to 10 Pages",
        "CMS Integration",
        "Speed Optimization",
        "On-page SEO",
        "3 Months Support",
      ],
    },
  ] satisfies PricingPlan[],
  marketingPending: {
    heading: "Marketing Packages Coming Soon",
    description:
      "In the supplied Figma file, the Marketing pricing tab reused Development copy. Final Marketing tier deliverables and pricing are awaiting owner confirmation—reach out for a tailored growth proposal.",
    ctaLabel: "Request Marketing Quote",
    ctaHref: "/contact?plan=marketing-custom",
  },
} as const;
