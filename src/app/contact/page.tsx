import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { AGENCY_FAQS } from "@/data/faq";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Startedge in Jatrabari, Dhaka",
  description:
    "Contact Startedge in Jatrabari, Dhaka, Bangladesh for web development from ৳15,000, e-commerce, SEO, digital marketing, UI/UX design, and maintenance.",
  path: "/contact",
});

function ContactFormFallback() {
  return (
    <div className="bg-white rounded-[16px] p-[20px] md:p-[24px] h-[590px] w-full animate-pulse" />
  );
}

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <section className="bg-white w-full">
        <div className="container-page pt-[36px] md:pt-[48px] pb-[16px] md:pb-[24px]">
          <div className="bg-[#fafafa] rounded-[24px] p-[20px] md:p-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[36px] lg:gap-[48px] items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between gap-[40px] py-[4px]">
              <div className="flex flex-col gap-[20px]">
                <h1 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212] max-w-[465px]">
                  Your Next Step Toward Digital Growth
                </h1>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[490px]">
                  We help your business grow through web development, digital marketing, and SEO.
                </p>
              </div>

              <div className="flex flex-col gap-[24px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[24px]">
                  <Reveal delay={0.05} className="flex flex-col gap-[8px]">
                    <p className="font-display font-medium text-[20px] leading-[1.1] tracking-[-0.04px] text-[#121212]">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="text-[16px] leading-[1.5] tracking-[-0.032px] text-[#45474d] hover:text-[#ff672c] transition-colors duration-200 w-fit rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </Reveal>

                  <Reveal delay={0.1} className="flex flex-col gap-[8px]">
                    <p className="font-display font-medium text-[20px] leading-[1.1] tracking-[-0.04px] text-[#121212]">Phone</p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="text-[16px] leading-[1.5] tracking-[-0.032px] text-[#45474d] hover:text-[#ff672c] transition-colors duration-200 w-fit tabular-nums rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </Reveal>
                </div>

                <Reveal delay={0.15} className="flex flex-col gap-[8px]">
                  <p className="font-display font-medium text-[20px] leading-[1.1] tracking-[-0.04px] text-[#121212]">Address</p>
                  <p className="text-[16px] leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[380px]">
                    {SITE_CONFIG.contact.address}
                  </p>
                </Reveal>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <Suspense fallback={<ContactFormFallback />}>
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>

      <FAQAccordion items={AGENCY_FAQS} />
      <CTASection heading="Ready to Build Something Great Together?" />
    </>
  );
}
