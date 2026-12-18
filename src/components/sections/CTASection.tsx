import type { ReactNode } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";

export function CTASection({
  heading: headingOverride,
  actions,
}: {
  heading?: string;
  actions?: ReactNode;
} = {}) {
  const { heading: defaultHeading, primaryLabel, primaryHref, secondaryLabel, secondaryHref, backgroundImage } =
    SITE_CONFIG.cta;

  return (
    <section className="relative w-full overflow-hidden bg-[#171717]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#171717]/70" />
      </div>

      <div className="relative z-10 container-band py-[76px] md:py-[100px] md:min-h-[529px] flex flex-col items-center justify-center text-center">
        <Reveal className="flex flex-col items-center gap-[32px] md:gap-[40px] max-w-[706px]">
          <h2 className="font-display font-medium text-white text-[clamp(2.25rem,5vw,4rem)] leading-[1.1] tracking-[-1.6px]">
            {headingOverride ?? defaultHeading}
          </h2>
          {actions ?? (
            <div className="flex flex-wrap items-center justify-center gap-[16px] md:gap-[24px]">
              <ButtonLink href={primaryHref} variant="primary" size="lg">
                {primaryLabel}
              </ButtonLink>
              <ButtonLink href={secondaryHref} variant="white-solid" size="lg">
                {secondaryLabel}
              </ButtonLink>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
