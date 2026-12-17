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
    <div className="bg-[#fafafa] rounded-[24px] p-[24px] md:p-[32px] h-[640px] w-full animate-pulse" />
  );
}

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <section className="bg-white w-full">
        <div className="container-page pt-[48px] md:pt-[64px] pb-[72px] md:pb-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] lg:gap-[60px] items-start">
            <Reveal className="lg:col-span-6 flex flex-col gap-[40px] md:gap-[48px]">
              <div className="flex flex-col gap-[20px]">
                <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
                  Your Next Step Toward Digital Growth
                </h1>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[490px]">
                  We help your business grow through web development, digital marketing, and SEO.
                </p>
              </div>

              <div className="flex flex-col gap-[28px] pt-[8px]">
                <Reveal delay={0.05} className="flex flex-col gap-[6px]">
                  <p className="text-[14px] font-medium text-[#5e626d]">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.04px] text-[#121212] hover:text-[#ff672c] transition-colors duration-200 w-fit rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </Reveal>

                <Reveal delay={0.1} className="flex flex-col gap-[6px]">
                  <p className="text-[14px] font-medium text-[#5e626d]">Phone</p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.04px] text-[#121212] hover:text-[#ff672c] transition-colors duration-200 w-fit tabular-nums rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                </Reveal>

                <Reveal delay={0.15} className="flex flex-col gap-[6px]">
                  <p className="text-[14px] font-medium text-[#5e626d]">Address</p>
                  <p className="font-display font-medium text-[20px] leading-[1.25] tracking-[-0.04px] text-[#121212] max-w-[360px]">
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
