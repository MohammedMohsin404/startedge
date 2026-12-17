import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { BLOG_POSTS } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Website, SEO & Marketing Guides for Bangladesh",
  description:
    "Practical guides from Startedge, Dhaka: website costs in Bangladesh, e-commerce, SEO, Google Business Profile, and digital marketing for growing businesses.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />
      {/* Hero — same pattern as /portfolio (Figma frame 253:171 hero
          node 253:194): #fafafa, py 80, eyebrow #ff672c 16px,
          64px title max-w 877, subtitle 16px medium max-w 628. */}
      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px]">
          <Reveal className="flex flex-col items-start gap-[16px] max-w-[877px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">Startedge Blog</p>
            <div className="flex flex-col items-start gap-[20px]">
              <h1 className="font-display font-medium text-[clamp(2.375rem,5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
                Website, SEO &amp; Marketing Guides for Bangladesh
              </h1>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[628px]">
                Straight answers on website costs, e-commerce, SEO, Google Business Profile,
                and growing online — written by the Startedge team in Dhaka.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-white w-full">
        <div className="container-page py-[64px] md:py-[80px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[24px] gap-y-[48px] items-stretch">
            {BLOG_POSTS.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) * 0.05} className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[#f2f2f2] bg-white transition-transform duration-300 ease-out hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                >
                  <span className="relative block aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="flex flex-1 flex-col gap-[10px] p-[24px]">
                    <span className="text-[14px] font-medium leading-[1.5] tracking-[-0.028px] text-[#ff672c]">
                      {post.category} · {post.readingTime}
                    </span>
                    <span className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212] group-hover:text-[#ff672c] transition-colors line-clamp-2 min-h-[53px]">
                      {post.h1}
                    </span>
                    <span className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] line-clamp-2 min-h-[48px]">
                      {post.description}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
