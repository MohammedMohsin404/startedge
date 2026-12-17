import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ClientReviewsSection } from "@/components/sections/ClientReviewsSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { AGENCY_FAQS } from "@/data/faq";
import { SERVICES_PAGE_LIST } from "@/data/services";

export const metadata: Metadata = pageMetadata({
  title: "Digital Agency Services in Dhaka, Bangladesh",
  description:
    "Explore Startedge services in Dhaka: web development from ৳15,000, e-commerce websites, SEO, digital marketing, UI/UX design, and website maintenance.",
  path: "/services",
  image: "/images/services-hero-analytics.png",
});

const HERO_MOSAIC_COL_1 = [
  "/images/service-webdev.png",
  "/images/service-uiux.png",
  "/images/service-marketing.png",
];

/* Figma 148:102: image sits left for these three, right for the rest. */
const IMAGE_LEFT_IDS = new Set(["digital-marketing", "website-maintenance", "ui-ux-design"]);

const HERO_MOSAIC_COL_2 = [
  "/images/services-hero-analytics.png",
  "/images/service-seo.png",
  "/images/service-maintenance.png",
];

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <JsonLd data={faqJsonLd(AGENCY_FAQS)} />
      <section className="bg-white w-full overflow-hidden">
        <div className="container-page pt-[36px] md:pt-[48px] pb-[64px] md:pb-[80px] lg:py-0 lg:min-h-[576px]">
          <div className="grid grid-cols-1 lg:grid-cols-[247px_minmax(0,1fr)_247px] gap-[40px] lg:gap-[32px] items-center lg:min-h-[576px]">
            {/* Left image column — tickers upward */}
            <div className="hidden lg:block relative h-[576px] overflow-hidden ticker-hover-pause" aria-hidden="true">
              <div className="flex flex-col animate-ticker-y">
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex flex-col gap-[16px] pb-[16px]">
                    {HERO_MOSAIC_COL_1.map((imgSrc) => (
                      <div key={imgSrc} className="relative h-[197px] w-full rounded-[16px] overflow-hidden shrink-0">
                        <Image src={imgSrc} alt="" fill sizes="247px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[225px] bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[225px] bg-gradient-to-t from-white to-transparent" />
            </div>

            <Reveal className="flex flex-col items-center text-center gap-[32px]">
              <div className="flex flex-col items-center gap-[16px]">
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
                  Services
                </p>
                <div className="flex flex-col items-center gap-[20px]">
                  <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212] max-w-[694px]">
                    Digital Solutions Built Around Your Business
                  </h1>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[623px]">
                    From building your website to growing your digital presence, we provide the expertise you need to move forward.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-[16px]">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  Get free consultation
                </ButtonLink>
                <ButtonLink href="/portfolio" variant="outline" size="lg">
                  View our work
                </ButtonLink>
              </div>
            </Reveal>

            {/* Right image column — tickers downward */}
            <div className="hidden lg:block relative h-[576px] overflow-hidden ticker-hover-pause" aria-hidden="true">
              <div className="flex flex-col animate-ticker-y-reverse">
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex flex-col gap-[16px] pb-[16px]">
                    {HERO_MOSAIC_COL_2.map((imgSrc) => (
                      <div key={imgSrc} className="relative h-[197px] w-full rounded-[16px] overflow-hidden shrink-0">
                        <Image src={imgSrc} alt="" fill sizes="247px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[225px] bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[225px] bg-gradient-to-t from-white to-transparent" />
            </div>

            {/* Mobile/tablet mosaic (static, below the text) */}
            <Reveal delay={0.08} className="lg:hidden relative">
              <div className="relative grid grid-cols-2 gap-[16px] h-[340px] sm:h-[440px] overflow-hidden">
                <div className="flex flex-col gap-[16px] -mt-[24px]">
                  {HERO_MOSAIC_COL_1.map((imgSrc, idx) => (
                    <div key={imgSrc} className="relative aspect-[5/4] w-full rounded-[16px] overflow-hidden shrink-0">
                      <Image
                        src={imgSrc}
                        alt={["Web development project by Startedge in Dhaka", "UI UX design work by Startedge", "Digital marketing campaign by Startedge"][idx]}
                        fill
                        priority={idx === 0}
                        sizes="45vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-[16px] mt-[16px]">
                  {HERO_MOSAIC_COL_2.map((imgSrc, idx) => (
                    <div key={imgSrc} className="relative aspect-[5/4] w-full rounded-[16px] overflow-hidden shrink-0">
                      <Image
                        src={imgSrc}
                        alt={["Digital marketing analytics dashboard", "SEO optimization work by Startedge", "Website maintenance and support by Startedge"][idx]}
                        fill
                        sizes="45vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-white to-transparent" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[90px] bg-gradient-to-t from-white to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px] flex flex-col gap-[40px] md:gap-[80px]">
          {SERVICES_PAGE_LIST.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={idx * 0.04}
              className="bg-white border border-[#f2f2f2] rounded-[16px] p-[20px] md:p-[24px] grid grid-cols-1 lg:grid-cols-2 min-[1440px]:grid-cols-[503px_709px] gap-[28px] lg:gap-[48px] min-[1440px]:gap-[60px] items-stretch transition-transform duration-300 ease-out hover:-translate-y-[4px]"
            >
              <div
                id={service.id}
                className={`flex flex-col justify-center min-[1440px]:justify-end gap-[16px] scroll-mt-[96px] min-[1440px]:min-h-[566px] min-[1440px]:pb-[24px] ${
                  IMAGE_LEFT_IDS.has(service.id) ? "lg:order-2" : ""
                }`}
              >
                <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.4px] text-[#121212]">
                  {service.title}
                </h2>
                <p className="text-[18px] md:text-[20px] font-medium leading-[1.5] tracking-[-0.04px] text-[#45474d]">
                  {service.description}
                </p>
                <div>
                  <Link
                    href={service.href}
                    className="group inline-flex items-center gap-[8px] min-h-[45px] text-[16px] font-medium text-[#121212] hover:text-[#ff672c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] rounded-[8px]"
                  >
                    Learn more
                    <ArrowRight className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                className={`relative aspect-[709/566] w-full rounded-[16px] overflow-hidden ${
                  IMAGE_LEFT_IDS.has(service.id) ? "lg:order-1" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={`${service.title} services by Startedge in Dhaka, Bangladesh`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 709px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>


      <section className="bg-white w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col items-center gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[568px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">Our Process</p>
            <div className="flex flex-col items-center gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
                From Idea to Launch
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[476px]">
              A clear process from first conversation to ongoing support, so you always
                know what happens next.
              </p>
            </div>
          </Reveal>
          <ol className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
            {[
              ["Discovery", "We learn about your business, customers, and goals."],
              ["Strategy & Planning", "Scope, pages, features, timeline, and price confirmed in writing."],
              ["Design", "You review designs and layouts before development begins."],
              ["Development", "We build fast, responsive, search-ready pages and features."],
              ["Testing & Launch", "You test the preview, we fix feedback, then launch."],
              ["Ongoing Support", "Maintenance, marketing, and improvements after launch."],
            ].map(([title, text], index) => (
              <li key={title} className="bg-[#fafafa] border border-[#f2f2f2] rounded-[16px] p-[24px] h-full min-h-[298px] flex flex-col justify-between gap-[32px] transition-transform duration-300 ease-out hover:-translate-y-[4px]">
                <span className="font-display font-medium text-[32px] leading-[1.1] tracking-[-0.32px] text-[#ff672c] tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-display font-medium text-[24px] leading-[26px] tracking-[-0.24px] text-[#121212]">{title}</h3>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] line-clamp-2 min-h-[48px]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyChooseSection />

      <ClientReviewsSection />

      <FAQAccordion items={AGENCY_FAQS} />

      <CTASection />
    </>
  );
}
