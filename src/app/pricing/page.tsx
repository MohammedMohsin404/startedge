import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { PricingSection } from "@/components/sections/PricingSection";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import type { FAQItem } from "@/data/faq";
import { SITE_CONFIG } from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Website Pricing in Bangladesh — Packages from ৳15,000",
  description:
    "Startedge website pricing in Bangladesh: Basic ৳15,000 and Professional ৳35,000, most websites in 7–14 business days. SEO, marketing, and maintenance quoted by scope.",
  path: "/pricing",
});

const PRICING_FAQS: FAQItem[] = [
  { id: "bangla-price", question: "ওয়েবসাইট বানাতে কত টাকা লাগে?", answer: "Startedge-এ Basic প্যাকেজ ৳15,000 (৫ পেজ পর্যন্ত) এবং Professional প্যাকেজ ৳35,000 (CMS সহ ১০ পেজ পর্যন্ত)। বেশিরভাগ ওয়েবসাইট ৭–১৪ কর্মদিবসে সম্পন্ন হয়।" },
  { id: "timeline", question: "How long will my website take?", answer: "Most websites are completed within 7–14 business days, depending on size, features, and content readiness." },
  { id: "seo-included", question: "Is SEO included in the packages?", answer: "Basic includes basic SEO setup and Professional includes on-page SEO. Ongoing SEO campaigns are quoted separately after an audit." },
  { id: "custom", question: "What if I need e-commerce or custom features?", answer: "E-commerce, booking, payments, and custom features are quoted after a short scoping discussion so the price matches the actual work." },
  { id: "more-pages", question: "What if I need more pages later?", answer: "Your website can grow after launch. Additional pages and features are quoted before work starts, and maintenance plans can cover regular updates." },
  { id: "support", question: "How much support is included?", answer: "Basic includes 1 month of support and Professional includes 3 months. Ongoing website maintenance is available after that." },
];

const OTHER_SERVICES = [
  { name: "E-commerce Website Development", href: "/services/ecommerce-website-development", price: "Custom quote", note: "Based on products, payments, and courier needs" },
  { name: "SEO Services", href: "/services/seo-services", price: "Quoted after audit", note: "Technical, local, and content SEO with monthly reporting" },
  { name: "Digital Marketing", href: "/services/digital-marketing", price: "Custom quote", note: "Channels, content, and campaigns planned around your goals" },
  { name: "UI/UX Design", href: "/services/ui-ux-design", price: "Quoted by scope", note: "Based on screens and product complexity" },
  { name: "Website Maintenance", href: "/services/website-maintenance", price: "Monthly care plan", note: "Updates, backups, security, and content changes" },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(PRICING_FAQS)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Startedge Website Packages",
          itemListElement: [
            { "@type": "Offer", position: 1, name: "Basic Website Package", price: "15000", priceCurrency: "BDT", url: `${SITE_CONFIG.url}/pricing` },
            { "@type": "Offer", position: 2, name: "Professional Website Package", price: "35000", priceCurrency: "BDT", url: `${SITE_CONFIG.url}/pricing` },
          ],
        }}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]} />
      <section className="bg-white w-full">
        <div className="container-page pt-[32px] md:pt-[48px] pb-[24px] flex flex-col items-center text-center gap-[16px]">
          <p className="text-[16px] font-medium text-[#ff6a00]">Pricing in Bangladesh</p>
          <h1 className="font-display font-medium text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-1.4px] text-[#121212] max-w-[820px]">
            Website Packages from ৳15,000
          </h1>
          <p className="text-[17px] leading-[1.65] text-[#45474d] max-w-[720px]">
            Startedge website packages start at ৳15,000 for Basic (up to 5 pages) and ৳35,000
            for Professional (up to 10 pages with CMS). Most websites are completed within
            7–14 business days. No hidden pricing games — scope and price are confirmed in
            writing before work begins.
          </p>
        </div>
      </section>

      <PricingSection />

      <section className="bg-white w-full">
        <div className="container-page py-[64px] md:py-[80px] flex flex-col gap-[36px]">
          <Reveal className="flex flex-col gap-[14px] max-w-[680px]">
            <p className="text-[16px] font-medium text-[#ff6a00]">Other services</p>
            <h2 className="font-display font-medium text-[clamp(1.9rem,3.5vw,2.75rem)] leading-[1.1] tracking-[-0.8px] text-[#121212]">
              Honest pricing for every service
            </h2>
            <p className="text-[16px] leading-[1.6] text-[#45474d]">
              Some services cannot be priced responsibly without understanding your business.
              For those, we scope first and quote in writing — instead of publishing a low
              number that grows later.
            </p>
          </Reveal>
          <div className="overflow-x-auto rounded-[16px] border border-[#f2f2f2]">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-[#fafafa]">
                <tr>
                  <th className="p-[18px] font-display font-medium text-[#121212]">Service</th>
                  <th className="p-[18px] font-display font-medium text-[#121212]">Pricing</th>
                  <th className="p-[18px] font-display font-medium text-[#121212]">How it works</th>
                </tr>
              </thead>
              <tbody>
                {OTHER_SERVICES.map((service) => (
                  <tr key={service.href} className="border-t border-[#f2f2f2]">
                    <td className="p-[18px]">
                      <Link href={service.href} className="font-medium text-[#121212] hover:text-[#ff6a00]">
                        {service.name}
                      </Link>
                    </td>
                    <td className="p-[18px] text-[#45474d]">{service.price}</td>
                    <td className="p-[18px] text-[#45474d]">{service.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Reveal className="bg-[#fafafa] border border-[#f2f2f2] rounded-[20px] p-[28px] md:p-[36px] flex flex-col md:flex-row md:items-center justify-between gap-[24px]">
            <div className="flex flex-col gap-[10px] max-w-[700px]">
              <h2 className="font-display font-medium text-[26px] leading-[1.15] text-[#121212]">
                Not sure which package fits?
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#45474d]">
                Tell us about your business and goals. We will recommend the smallest package
                that does the job — and explain the trade-offs in plain language.
              </p>
            </div>
            <ButtonLink href="/contact" variant="primary" size="lg" className="shrink-0">
              Get free consultation
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <FAQAccordion items={PRICING_FAQS} heading="Pricing FAQs" />
      <CTASection />
    </>
  );
}
