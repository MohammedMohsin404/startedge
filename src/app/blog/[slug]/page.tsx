import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ButtonLink } from "@/components/ui/Buttons";
import { BLOG_POSTS, getBlogPost } from "@/data/blog";
import { getServicePage } from "@/data/service-pages";
import { SITE_CONFIG } from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const metadata = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
  return {
    ...metadata,
    openGraph: {
      ...(metadata.openGraph ?? {}),
      type: "article",
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: ["Startedge Team"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const service = getServicePage(post.relatedService);
  const more = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.h1,
          description: post.description,
          image: `${SITE_CONFIG.url}${post.image}`,
          datePublished: post.published,
          dateModified: post.updated,
          author: { "@type": "Organization", name: "Startedge Team", url: SITE_CONFIG.url },
          publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
          mainEntityOfPage: `${SITE_CONFIG.url}/blog/${post.slug}`,
          inLanguage: "en-BD",
        }}
      />
      <JsonLd data={faqJsonLd(post.faqs)} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.category, path: `/blog/${post.slug}` },
        ]}
      />
      <article className="bg-white w-full">
        {/* Left-aligned column (user correction 2026-12-18; no Figma
            blog frame in design-spec, no centering evidence). pt-48
            = spec hero top padding now breadcrumbs are schema-only. */}
        <div className="container-page pt-[36px] md:pt-[48px] pb-[64px] md:pb-[80px] flex flex-col items-start">
          <div className="w-full max-w-[820px] flex flex-col gap-[24px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {post.category} · {post.readingTime}
            </p>
            <h1 className="font-display font-medium text-[clamp(1.625rem,4.5vw,3.5rem)] leading-[1.12] tracking-[-1.2px] text-[#121212]">
              {post.h1}
            </h1>
            <p className="text-[15px] text-[#5e626d]">
              By Startedge Team · Published{" "}
              <time dateTime={post.published}>12 December 2026</time> · Updated{" "}
              <time dateTime={post.updated}>12 December 2026</time>
            </p>
            <div className="bg-[#fafafa] border border-[#f2f2f2] rounded-[16px] p-[24px]">
              <p className="text-[17px] leading-[1.65] text-[#121212]">
                <strong>Short answer:</strong> {post.directAnswer}
              </p>
            </div>
            <div className="relative aspect-[16/9] w-full rounded-[16px] overflow-hidden">
              <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 820px" className="object-cover" />
            </div>
            {post.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-[14px] pt-[12px]">
                <h2 className="font-display font-medium text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.6px] text-[#121212]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[17px] leading-[1.7] text-[#45474d]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-[22px] flex flex-col gap-[8px] text-[16px] leading-[1.6] text-[#45474d]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {service && (
              <div className="bg-[#171717] text-white rounded-[16px] p-[28px] md:p-[36px] flex flex-col md:flex-row md:items-center justify-between gap-[24px] mt-[16px]">
                <div className="flex flex-col gap-[8px]">
                  <h2 className="font-display font-medium text-[24px] leading-[1.2] text-white">
                    Need help with {service.name.toLowerCase()}?
                  </h2>
                  <p className="text-[16px] leading-[1.55] text-[#e0e0e0]">{service.description}</p>
                </div>
                <ButtonLink href={`/services/${service.slug}`} variant="primary" size="lg" className="shrink-0">
                  Explore service
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </article>
      {/* Article above is white with pb-80; default FAQ py-100 top
          would stack to a 180px same-bg gap. */}
      <FAQAccordion items={post.faqs} heading="Related questions" paddingClassName="pt-[8px] md:pt-[16px] pb-[72px] md:pb-[100px]" />
      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px] flex flex-col gap-[48px]">
          <h2 className="font-display font-medium text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] tracking-[-0.96px] text-[#121212]">
            More guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] items-stretch">
            {more.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="group bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full flex flex-col gap-[8px] transition-transform duration-300 ease-out hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]">
                <span className="text-[14px] font-medium leading-[1.5] tracking-[-0.028px] text-[#ff672c]">{item.category} · {item.readingTime}</span>
                <span className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212] group-hover:text-[#ff672c] transition-colors line-clamp-2 min-h-[53px]">{item.h1}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
