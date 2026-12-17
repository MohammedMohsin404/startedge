import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — Websites & Digital Projects",
  description:
    "Explore websites, e-commerce, UI/UX design, and digital projects crafted by Startedge, a digital agency in Dhaka, Bangladesh.",
  path: "/portfolio",
});

/**
 * /portfolio — pixel-matched to Figma copy file gYK5c9EutcnptYVANkFr2B,
 * Portfolio page frame 253:171: hero node 253:194 (#fafafa, py 80,
 * left-aligned eyebrow #ff672c, 64px title max-w 877, subtitle
 * max-w 628), content node 258:531 (white, py 80, tabs + grid),
 * then the final CTA (node 253:372). No FAQ section in the Figma
 * frame, so none is rendered here.
 */
export default function PortfolioPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }]} />

      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px]">
          <Reveal className="flex flex-col items-start gap-[16px] max-w-[877px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              Our Portfolio
            </p>
            <div className="flex flex-col items-start gap-[20px]">
              <h1 className="font-display font-medium text-[clamp(2.375rem,5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
                Projects That Reflect Our Passion for Quality
              </h1>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[628px]">
                Explore a selection of websites and digital experiences we&apos;ve crafted for businesses across different industries.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-page py-[64px] md:py-[80px]">
          <PortfolioGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
