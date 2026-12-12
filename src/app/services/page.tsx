import type { Metadata } from "next";
import Image from "next/image";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ClientReviewsSection } from "@/components/sections/ClientReviewsSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { AGENCY_FAQS } from "@/data/faq";
import { SERVICES_PAGE_LIST } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Startedge services: Web Development, Digital Marketing, Website Maintenance, SEO Optimization, and UI/UX Design.",
};

const HERO_MOSAIC_COL_1 = [
  "/images/service-webdev.png",
  "/images/service-uiux.png",
  "/images/service-marketing.png",
];

const HERO_MOSAIC_COL_2 = [
  "/images/services-hero-analytics.png",
  "/images/service-seo.png",
  "/images/service-maintenance.png",
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white w-full overflow-hidden">
        <div className="container-page pt-[36px] md:pt-[48px] pb-[64px] md:pb-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[48px] items-center">
            <Reveal className="lg:col-span-6 flex flex-col gap-[32px]">
              <div className="flex flex-col gap-[16px]">
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
                  Services
                </p>
                <div className="flex flex-col gap-[20px]">
                  <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
                    Digital Solutions Built Around Your Business
                  </h1>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[623px]">
                    From building your website to growing your digital presence, we provide the expertise you need to move forward.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-[16px]">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  Get free consultation
                </ButtonLink>
                <ButtonLink href="/portfolio" variant="outline" size="lg">
                  View our work
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 relative">
              <div className="relative grid grid-cols-2 gap-[16px] h-[380px] sm:h-[480px] lg:h-[560px] overflow-hidden">
                <div className="flex flex-col gap-[16px] -mt-[32px]">
                  {HERO_MOSAIC_COL_1.map((imgSrc, idx) => (
                    <div
                      key={imgSrc}
                      className="relative aspect-[5/4] w-full rounded-[16px] overflow-hidden shrink-0"
                    >
                      <Image
                        src={imgSrc}
                        alt={`Startedge service showcase ${idx + 1}`}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 45vw, 260px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-[16px] mt-[24px]">
                  {HERO_MOSAIC_COL_2.map((imgSrc, idx) => (
                    <div
                      key={imgSrc}
                      className="relative aspect-[5/4] w-full rounded-[16px] overflow-hidden shrink-0"
                    >
                      <Image
                        src={imgSrc}
                        alt={`Startedge digital analytics and design ${idx + 1}`}
                        fill
                        sizes="(max-width: 1024px) 45vw, 260px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-white to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-white to-transparent"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px] flex flex-col gap-[24px] md:gap-[32px]">
          {SERVICES_PAGE_LIST.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={idx * 0.04}
              className="bg-white border border-[#f2f2f2] rounded-[24px] p-[20px] md:p-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px] items-center"
            >
              <div
                id={service.id}
                className={`lg:col-span-6 flex flex-col gap-[20px] scroll-mt-[96px] ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.4px] text-[#121212]">
                  {service.title}
                </h2>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                  {service.description}
                </p>
                <div className="pt-[4px]">
                  <ButtonLink href={service.href} variant="outline" size="sm">
                    Get free consultation
                  </ButtonLink>
                </div>
              </div>

              <div
                className={`lg:col-span-6 relative aspect-[16/10] w-full rounded-[16px] overflow-hidden ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <WhyChooseSection />

      <ClientReviewsSection />

      <FAQAccordion items={AGENCY_FAQS} />

    </>
  );
}
