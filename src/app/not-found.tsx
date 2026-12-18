import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found on the Startedge website.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-white w-full">
      <div className="container-page pt-[36px] md:pt-[48px] pb-[64px] md:pb-[80px]">
        <Reveal>
        {/* Left-aligned per user correction 2026-12-18: design-spec
            records only the 200px number + #fafafa container for Figma
            359:3324, no centering evidence — unverified. */}
        <div className="bg-[#fafafa] border border-[#f2f2f2] rounded-[24px] px-[24px] md:px-[60px] py-[48px] md:py-[64px] md:min-h-[627px] flex flex-col items-start justify-center text-left gap-[32px] md:gap-[48px]">
          <p className="font-display font-medium tabular-nums text-[clamp(5.5rem,18vw,12.5rem)] leading-[1.05] tracking-[-5px] text-[#121212]">
            404
          </p>

          <div className="flex flex-col items-start gap-[20px]">
            <h1 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              Oops! Page not found.
            </h1>
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[464px]">
              The page you&apos;re looking for may have moved, been removed, or never existed. Let&apos;s get you back on track.
            </p>
          </div>

          <div className="flex flex-col items-start gap-[24px]">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-[16px] w-full">
              <ButtonLink href="/" variant="primary" size="lg" className="w-full sm:w-[200px]">
                Back to home
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="lg" className="w-full sm:w-[200px]">
                Contact us
              </ButtonLink>
            </div>
            <p className="text-[16px] font-medium italic leading-[1.5] tracking-[-0.032px] text-[#45474d]">
              Good things are still happening on the right page.
            </p>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
