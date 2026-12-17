import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICE_PAGES, getServicePage } from "@/data/service-pages";
import { SITE_CONFIG } from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const related = service.related
    .map((relatedSlug) => getServicePage(relatedSlug))
    .filter((item) => item !== undefined);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${SITE_CONFIG.url}/services/${service.slug}`,
    provider: { "@id": `${SITE_CONFIG.url}/#organization` },
    areaServed: [
      { "@type": "City", name: "Dhaka" },
      { "@type": "Country", name: "Bangladesh" },
    ],
    ...(service.slug === "web-development"
      ? {
          offers: [
            { "@type": "Offer", name: "Basic Website Package", price: "15000", priceCurrency: "BDT" },
            { "@type": "Offer", name: "Professional Website Package", price: "35000", priceCurrency: "BDT" },
          ],
        }
      : {}),
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      />

      <section className="bg-white w-full overflow-hidden">
        <div className="container-page pt-[32px] md:pt-[48px] pb-[64px] md:pb-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[48px] items-center">
            <Reveal className="lg:col-span-6 flex flex-col gap-[28px]">
              <div className="flex flex-col gap-[16px]">
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
                  {service.eyebrow}
                </p>
                <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
                  {service.h1}
                </h1>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[620px]">
                  {service.intro}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-[16px]">
                <ButtonLink href={`/contact?service=${service.slug}`} variant="primary" size="lg">
                  Get free consultation
                </ButtonLink>
                <ButtonLink href="/pricing" variant="outline" size="lg">
                  See pricing
                </ButtonLink>
              </div>
              <p className="text-[14px] font-medium tracking-[-0.028px] text-[#5e626d]">
                Based in Jatrabari, Dhaka · Serving businesses across Bangladesh ·{" "}
                <a href={SITE_CONFIG.contact.phoneHref} className="font-medium text-[#121212] hover:text-[#ff672c]">
                  {SITE_CONFIG.contact.phone}
                </a>
              </p>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-6 relative aspect-[16/11] w-full rounded-[24px] overflow-hidden">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[72px] md:py-[80px] grid grid-cols-1 lg:grid-cols-12 gap-[40px]">
          <Reveal className="lg:col-span-5 flex flex-col gap-[16px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">Who this is for</p>
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              Built for businesses like yours
            </h2>
          </Reveal>
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {service.whoFor.map((item) => (
              <li key={item} className="bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full flex items-start gap-[12px] text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-[4px] hover:shadow-[0_12px_32px_rgba(18,18,18,0.06)]">
                <Image src="/icons/check-light-card.svg" alt="" width={18} height={18} unoptimized className="w-[18px] h-[18px] shrink-0 mt-[3px]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[40px]">
          <Reveal className="flex flex-col gap-[14px] max-w-[640px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">What you get</p>
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {service.name} deliverables
            </h2>
          </Reveal>
          {/* Numbered deliverable cards — differentiated from the plain
              card grid above and the dark process cards below */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] items-stretch">
            {service.deliverables.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04} className="h-full">
                <article className="bg-[#fafafa] border border-[#f2f2f2] rounded-[16px] p-[24px] h-full flex flex-col gap-[14px] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-[4px] hover:shadow-[0_12px_32px_rgba(18,18,18,0.06)]">
                  <span className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-[#fff5f0] font-display font-medium text-[16px] text-[#ff672c] tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display font-medium text-[20px] leading-[1.2] text-[#121212]">{item.title}</h3>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] min-h-[72px]">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171717] w-full text-white">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[40px]">
          <Reveal className="flex flex-col gap-[14px] max-w-[640px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">Our process</p>
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px]">
              How working with Startedge works
            </h2>
          </Reveal>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
            {service.process.map((step, index) => (
              <li key={step.title} className="bg-[#1a1a1a] border border-white/10 rounded-[16px] p-[24px] h-full flex flex-col gap-[10px] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-[4px] hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
                <span className="font-display font-medium text-[28px] leading-[1.1] tracking-[-0.5px] text-[#ff672c] tabular-nums">{index + 1}</span>
                <h3 className="font-display font-medium text-[20px]">{step.title}</h3>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] min-h-[70px]">{step.text}</p>
              </li>
            ))}
          </ol>
          <Reveal className="bg-white text-[#121212] rounded-[24px] p-[28px] md:p-[36px] flex flex-col md:flex-row md:items-center justify-between gap-[24px]">
            <div className="flex flex-col gap-[10px] max-w-[720px]">
              <h2 className="font-display font-medium text-[24px] md:text-[32px] leading-[1.1] tracking-[-0.32px]">{service.priceHeading}</h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">{service.priceText}</p>
            </div>
            <ButtonLink href={`/contact?service=${service.slug}`} variant="primary" size="lg" className="shrink-0">
              Request a quote
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <FAQAccordion items={service.faqs} heading={`${service.name} FAQs`} />

      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[28px]">
          <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
            Related services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
            {related.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="group bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full flex flex-col gap-[8px] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-[4px] hover:shadow-[0_12px_32px_rgba(18,18,18,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]">
                <span className="font-display font-medium text-[20px] leading-[1.2] text-[#121212] group-hover:text-[#ff672c] transition-colors">{item.name}</span>
                <span className="text-[16px] leading-[1.5] tracking-[-0.032px] text-[#45474d] min-h-[48px]">{item.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
