import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { StoryCardPair } from "@/components/sections/StorySection";
import { ClientReviewsSection } from "@/components/sections/ClientReviewsSection";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import {
  ABOUT_CAPABILITIES,
  ABOUT_HERO,
  ABOUT_MISSION_VISION,
  ABOUT_STORY_HEADER,
  ABOUT_TEAM,
  ABOUT_VALUES,
} from "@/data/about";

export const metadata: Metadata = pageMetadata({
  title: "About Startedge — Digital Agency in Dhaka, Bangladesh",
  description:
    "Meet Startedge, a digital agency in Jatrabari, Dhaka helping Bangladeshi businesses grow through web development, UI/UX design, SEO, and digital marketing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }]} />
      <section className="relative w-full overflow-hidden bg-[#171717] min-h-[540px] md:min-h-[656px] flex items-end">
        <Image
          src={ABOUT_HERO.image}
          alt="Startedge leadership and engineering team"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15"
        />

        <div className="relative z-10 container-page pt-[100px] pb-[64px] md:pb-[80px]">
          <Reveal className="flex flex-col gap-[36px] md:gap-[48px] max-w-[877px]">
            <div className="flex flex-col gap-[16px]">
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
                {ABOUT_HERO.eyebrow}
              </p>
              <div className="flex flex-col gap-[20px]">
                <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-white">
                  {ABOUT_HERO.heading}
                </h1>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] max-w-[628px]">
                  {ABOUT_HERO.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[16px]">
              <ButtonLink href={ABOUT_HERO.primaryCta.href} variant="primary" size="lg">
                {ABOUT_HERO.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={ABOUT_HERO.secondaryCta.href} variant="white-solid" size="lg">
                {ABOUT_HERO.secondaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[578px] mx-auto">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {ABOUT_STORY_HEADER.eyebrow}
            </p>
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {ABOUT_STORY_HEADER.headingLine1}
              <br />
              {ABOUT_STORY_HEADER.headingLine2}
            </h2>
          </Reveal>

          <StoryCardPair variant="about" />
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-page py-[72px] md:py-[80px] grid grid-cols-1 lg:grid-cols-2 gap-[48px] lg:gap-[96px]">
          <Reveal className="flex flex-col gap-[24px]">
            <h2 className="font-display font-medium text-center text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {ABOUT_MISSION_VISION.mission.label}
            </h2>
            <div className="relative aspect-[612/500] w-full rounded-[16px] overflow-hidden">
              <Image
                src={ABOUT_MISSION_VISION.mission.image}
                alt={ABOUT_MISSION_VISION.mission.label}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-[16px] w-full">
              <h3 className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.24px] text-[#121212]">
                {ABOUT_MISSION_VISION.mission.heading}
              </h3>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                {ABOUT_MISSION_VISION.mission.description}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-[24px]">
            <h2 className="font-display font-medium text-center text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {ABOUT_MISSION_VISION.vision.label}
            </h2>
            <div className="relative aspect-[612/500] w-full rounded-[16px] overflow-hidden">
              <Image
                src={ABOUT_MISSION_VISION.vision.image}
                alt={ABOUT_MISSION_VISION.vision.label}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-[16px] w-full">
              <h3 className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.24px] text-[#121212]">
                {ABOUT_MISSION_VISION.vision.heading}
              </h3>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                {ABOUT_MISSION_VISION.vision.description}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#171717] w-full text-white">
        <div className="container-page pt-[72px] md:pt-[80px] pb-[40px] flex flex-col gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[600px] mx-auto">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {ABOUT_CAPABILITIES.eyebrow}
            </p>
            <div className="flex flex-col gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-white max-w-[568px]">
                {ABOUT_CAPABILITIES.heading}
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] max-w-[514px]">
                {ABOUT_CAPABILITIES.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-[48px] md:gap-[80px]">
            {ABOUT_CAPABILITIES.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_479px] gap-[24px] lg:gap-[80px] items-center border-t border-white/10 pt-[48px] md:pt-[64px]">
                  <div className="flex flex-col gap-[16px] lg:flex-row lg:items-start lg:justify-between lg:gap-[32px]">
                    <h3 className="font-display font-medium text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.32px] text-white shrink-0">
                      {item.title}
                    </h3>
                    <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] lg:max-w-[420px]">
                      {item.description}
                    </p>
                  </div>
                  <div className="relative aspect-[479/302] w-full rounded-[16px] overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-[4px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 479px"
                      className="object-cover"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171717] w-full text-white">
        <div className="container-page pt-[40px] pb-[72px] md:pb-[80px] flex flex-col gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[568px] mx-auto">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {ABOUT_VALUES.eyebrow}
            </p>
            <div className="flex flex-col gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-white">
                {ABOUT_VALUES.heading}
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] max-w-[476px]">
                {ABOUT_VALUES.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {ABOUT_VALUES.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <article className="bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full min-h-[260px] md:min-h-[296px] flex flex-col justify-between gap-[32px] transition-transform duration-300 ease-out hover:-translate-y-[4px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={48}
                    height={48}
                    unoptimized
                    className="w-[48px] h-[48px]"
                  />
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.24px] text-[#121212]">
                      {item.label}
                    </h3>
                    <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] min-h-[48px]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[578px] mx-auto">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {ABOUT_TEAM.eyebrow}
            </p>
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {ABOUT_TEAM.heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-[24px]">
            {ABOUT_TEAM.roles.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.06} className={idx === 0 ? "lg:col-span-2 lg:col-start-2" : idx === 1 ? "lg:col-span-2" : "lg:col-span-2 lg:col-start-3"}>
                <article className="flex flex-col gap-[16px]">
                  <div className="relative aspect-[424/475] w-full rounded-[16px] overflow-hidden bg-[#fafafa] transition-transform duration-300 ease-out hover:-translate-y-[4px]">
                    <Image
                      src={member.image}
                      alt={`${member.role} — ${member.department}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 424px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-display font-medium text-[24px] leading-[26px] tracking-[-0.24px] text-[#121212]">
                      {member.role}
                    </h3>
                    <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                      {member.department}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClientReviewsSection />

      <CTASection />
    </>
  );
}
