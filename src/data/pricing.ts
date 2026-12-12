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
}

export const PRICING_SECTION = {
  eyebrow: "Pricing Plans",
  heading: "Choose the Right Solution for Your Business",
  subtitle: "Flexible pricing designed to fit businesses of every size.",
  tabs: [
    { id: "development" as const, label: "Development" },
    { id: "marketing" as const, label: "Marketing" },
  ],
  // Figma-literal: Professional price slot (node 41:636) shows ৳15,000 while
  // its CTA button (node 41:662) shows ৳35,000. Reproduced as designed.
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
      priceDisplay: "৳15,000",
      ctaLabel: "Get started — ৳35,000",
      variant: "light",
      features: [
        "Up to 10 Pages",
        "CMS Integration",
        "Speed Optimization",
        "On-page SEO",
        "3 Months Support",
      ],
    },
  ] satisfies PricingPlan[],
} as const;
