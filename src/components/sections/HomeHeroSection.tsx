import Image from "next/image";
import { HERO_DATA } from "@/data/home";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

export function HomeHeroSection() {
  return (
    <section className="bg-white w-full overflow-hidden">
      <div className="container-page pt-[36px] md:pt-[48px] pb-[64px] md:pb-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,694fr)_minmax(0,578fr)] gap-[40px] lg:gap-[48px] items-center">
          <Reveal className="flex flex-col gap-[36px] md:gap-[48px] relative">
            <div className="flex flex-col gap-[24px]">
              <div className="flex flex-wrap items-center gap-[12px]">
                <div className="flex items-center -space-x-[12px]">
                  {HERO_DATA.avatars.map((avatar, index) => (
                    <div
                      key={avatar}
                      className="relative w-[30px] h-[30px] rounded-full border-2 border-white overflow-hidden shrink-0"
                    >
                      <Image
                        src={avatar}
                        alt={`Client portrait ${index + 1}`}
                        fill
                        sizes="30px"
                        priority
                        className="object-cover"
                      />
                    </div>
                  ))}
                  <div className="relative z-10 w-[30px] h-[30px] rounded-full bg-[#ff672c] border-2 border-white flex items-center justify-center shrink-0">
                    <span className="text-[8.5px] font-semibold tracking-tight text-white tabular-nums">
                      <CountUp value={HERO_DATA.badgeCount} />
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-[2px]">
                  <div className="flex items-center gap-[4px]">
                    <div className="flex items-center gap-[2px]" aria-label="4.9 out of 5 stars">
                      {HERO_DATA.ratingStars.map((star, idx) => (
                        <Image
                          key={star}
                          src={star}
                          alt=""
                          width={10}
                          height={10}
                          unoptimized
                          className={`w-[10px] h-[10px] ${idx === 4 ? "opacity-90" : ""}`}
                        />
                      ))}
                    </div>
                    {/* Fixed rating — no CountUp (user correction 2026-12-18) */}
                    <span className="text-[10px] leading-[1.3] font-semibold text-[#121212] tabular-nums">
                      {HERO_DATA.ratingValue}
                    </span>
                  </div>
                  <p className="text-[10px] leading-[1.3] font-medium tracking-[-0.02px] text-[#45474d]">
                    {HERO_DATA.ratingLabel}
                  </p>
                </div>
              </div>

              {/* Figma hero text: heading 694px wide / 64px, subtitle 623px / 16px, 20px gap — both exactly two lines on desktop */}
              <div className="flex flex-col gap-[20px]">
                <h1 className="font-display font-medium text-[clamp(2.375rem,4.2vw,3.5rem)] min-[1380px]:text-[4rem] leading-[1.1] tracking-[-1.6px] text-[#121212] max-w-[694px]">
                  {HERO_DATA.title}
                </h1>
                <p className="text-[16px] lg:text-[15px] xl:text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[623px]">
                  {HERO_DATA.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-[16px] md:gap-[24px] pt-[8px]">
                <ButtonLink href={HERO_DATA.primaryCta.href} variant="primary" size="lg">
                  {HERO_DATA.primaryCta.label}
                </ButtonLink>
                <ButtonLink href={HERO_DATA.secondaryCta.href} variant="orange-outline" size="lg">
                  {HERO_DATA.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>

            {/* Client-logo ticker with edge fade (client feedback 2026-12-14) */}
            <div className="relative pt-[8px] overflow-hidden ticker-mask-x ticker-hover-pause">
              <div className="flex w-max items-center opacity-80 animate-ticker-x">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex items-center gap-[40px] md:gap-[56px] pr-[40px] md:pr-[56px]"
                  >
                    {HERO_DATA.clientLogos.map((logo) => (
                      <div
                        key={logo.id}
                        className="inline-flex items-center gap-[6px] shrink-0 py-[6px]"
                      >
                        <Image
                          src={logo.markSrc}
                          alt=""
                          width={20}
                          height={24}
                          unoptimized
                          loading="eager"
                          className="h-[24px] w-auto object-contain"
                        />
                        <Image
                          src={logo.textSrc}
                          alt={copy === 0 ? logo.name : ""}
                          width={84}
                          height={24}
                          unoptimized
                          loading="eager"
                          className="h-[24px] w-auto object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative w-full aspect-[578/604] rounded-[24px] overflow-hidden bg-[#fafafa]">
              <Image
                src={HERO_DATA.heroImage}
                alt="Startedge leadership and creative digital team"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 578px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
