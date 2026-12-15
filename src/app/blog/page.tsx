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
      <section className="bg-white w-full">
        <div className="container-page pt-[32px] md:pt-[48px] pb-[64px] md:pb-[80px] flex flex-col gap-[48px]">
          <Reveal className="flex flex-col gap-[16px] max-w-[760px]">
            <p className="text-[16px] font-medium text-[#ff6a00]">Startedge Blog</p>
            <h1 className="font-display font-medium text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-1.4px] text-[#121212]">
              Website, SEO & Marketing Guides for Bangladesh
            </h1>
            <p className="text-[17px] leading-[1.65] text-[#45474d]">
              Straight answers on website costs, e-commerce, SEO, Google Business Profile,
              and growing online — written by the Startedge team in Dhaka.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
            {BLOG_POSTS.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) * 0.05} className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#f2f2f2] bg-white transition-transform duration-300 ease-out hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a00]"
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
                    <span className="text-[14px] font-medium text-[#ff6a00]">
                      {post.category} · {post.readingTime}
                    </span>
                    <span className="font-display font-medium text-[22px] leading-[1.2] tracking-[-0.3px] text-[#121212] group-hover:text-[#ff6a00] transition-colors line-clamp-2 min-h-[53px]">
                      {post.h1}
                    </span>
                    <span className="text-[15px] leading-[1.55] text-[#45474d] line-clamp-2 min-h-[46px]">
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
