"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { BLOOD_COMMUNITY_DATA } from "@/data/blood-community";
import { BLOOD_FAQS } from "@/data/faq";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { PositioningStatsSection } from "@/components/sections/PositioningStatsSection";
import { ActionButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { BloodModals, type BloodModalType } from "@/components/blood/BloodModals";

export function BloodCommunityPageClient() {
  const searchParams = useSearchParams();
  const [openModal, setOpenModal] = useState<BloodModalType>(() => {
    const param = searchParams.get("modal");
    return param === "request" || param === "donor" ? param : null;
  });

  return (
    <>
      <section className="bg-[#fafafa] w-full overflow-hidden">
        <div className="container-page pt-[48px] md:pt-[80px] pb-[64px] md:pb-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[48px] items-center">
            <Reveal className="lg:col-span-6 flex flex-col gap-[36px]">
              <div className="flex flex-col gap-[16px]">
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
                  {BLOOD_COMMUNITY_DATA.hero.eyebrow}
                </p>
                <div className="flex flex-col gap-[20px]">
                  <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
                    {BLOOD_COMMUNITY_DATA.hero.heading}
                  </h1>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[537px]">
                    {BLOOD_COMMUNITY_DATA.hero.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-[16px]">
                <ActionButton
                  variant="primary"
                  size="lg"
                  onClick={() => setOpenModal("request")}
                  className="w-full sm:w-[200px]"
                >
                  {BLOOD_COMMUNITY_DATA.hero.needBloodLabel}
                </ActionButton>
                <ActionButton
                  variant="donor-outline"
                  size="lg"
                  onClick={() => setOpenModal("donor")}
                  className="w-full sm:w-[200px]"
                >
                  {BLOOD_COMMUNITY_DATA.hero.becomeDonorLabel}
                </ActionButton>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative w-full aspect-[640/540] rounded-[16px] overflow-hidden">
                <Image
                  src={BLOOD_COMMUNITY_DATA.hero.image}
                  alt="Startedge Blood Community"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[623px] mx-auto">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {BLOOD_COMMUNITY_DATA.howWeHelp.eyebrow}
            </p>
            <div className="flex flex-col gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
                {BLOOD_COMMUNITY_DATA.howWeHelp.heading}
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[545px]">
                {BLOOD_COMMUNITY_DATA.howWeHelp.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-[48px] md:gap-[64px]">
            {BLOOD_COMMUNITY_DATA.howWeHelp.cards.map((card, idx) => {
              const reversed = idx === 1;
              return (
                <Reveal
                  key={card.id}
                  delay={idx * 0.06}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[60px] items-center"
                >
                  <div
                    className={`lg:col-span-7 relative h-[320px] sm:h-[440px] lg:h-[566px] rounded-[16px] overflow-hidden ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 709px"
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-5 flex flex-col justify-end gap-[32px] md:gap-[48px] lg:pb-[8px] ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-[16px]">
                      <h3 className="font-display font-medium text-[32px] md:text-[40px] leading-[1.1] tracking-[-0.8px] text-[#121212]">
                        {card.title}
                      </h3>
                      <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                        {card.description}
                      </p>
                    </div>

                    <ActionButton
                      variant="primary"
                      size="lg"
                      onClick={() => setOpenModal(card.modalType)}
                      className="w-full sm:w-[210px]"
                    >
                      {card.buttonLabel}
                    </ActionButton>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#171717] w-full text-white">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[664px] mx-auto">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {BLOOD_COMMUNITY_DATA.process.eyebrow}
            </p>
            <div className="flex flex-col gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-white">
                {BLOOD_COMMUNITY_DATA.process.heading}
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] max-w-[476px]">
                {BLOOD_COMMUNITY_DATA.process.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            {BLOOD_COMMUNITY_DATA.process.steps.map((step, idx) => (
              <Reveal key={step.id} delay={idx * 0.05} className="h-full">
                <article className="bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full min-h-[260px] md:min-h-[296px] flex flex-col justify-between gap-[32px] transition-transform duration-300 ease-out hover:-translate-y-[4px] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <Image
                    src={step.icon}
                    alt=""
                    width={48}
                    height={48}
                    unoptimized
                    className="w-[48px] h-[48px]"
                  />
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212]">
                      {step.title}
                    </h3>
                    <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                      {step.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fafafa] w-full border-b border-[#f2f2f2]">
        <div className="container-page py-[72px] md:py-[80px] grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[60px] items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-[16px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {BLOOD_COMMUNITY_DATA.guidelines.eyebrow}
            </p>
            <div className="flex flex-col gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
                {BLOOD_COMMUNITY_DATA.guidelines.heading}
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                {BLOOD_COMMUNITY_DATA.guidelines.subtitle}
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-7 bg-white border border-[#f2f2f2] rounded-[16px] p-[20px] md:p-[24px] flex flex-col gap-[20px] transition-transform duration-300 ease-out hover:-translate-y-[4px] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {BLOOD_COMMUNITY_DATA.guidelines.items.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-start gap-[16px] md:gap-[20px] ${
                  idx < BLOOD_COMMUNITY_DATA.guidelines.items.length - 1
                    ? "pb-[20px] border-b border-[#f2f2f2]"
                    : ""
                }`}
              >
                <div className="flex flex-col gap-[8px]">
                  <h3 className="flex items-center gap-[10px] font-display font-medium text-[20px] md:text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                      className="w-[24px] h-[24px] shrink-0"
                    />
                    {item.title}
                  </h3>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <PositioningStatsSection
        leadPhrase={BLOOD_COMMUNITY_DATA.impact.leadPhrase}
        restPhrase={BLOOD_COMMUNITY_DATA.impact.restPhrase}
        stats={BLOOD_COMMUNITY_DATA.impact.stats}
        statementMaxWidthClass="max-w-[844px]"
      />

      <FAQAccordion items={BLOOD_FAQS} />

      <section className="relative w-full overflow-hidden bg-[#171717]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <Image src="/images/cta-bg.png" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#171717]/70" />
        </div>
        <div className="relative z-10 container-page py-[76px] md:py-[100px] flex flex-col items-center justify-center text-center">
          <Reveal className="flex flex-col items-center gap-[32px] md:gap-[40px] max-w-[706px]">
            <h2 className="font-display font-medium text-white text-[clamp(2.25rem,5vw,4rem)] leading-[1.1] tracking-[-0.025em]">
              Give Blood. Find Blood. Help Someone Live.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-[16px]">
              <ActionButton variant="primary" size="lg" onClick={() => setOpenModal("request")} className="w-full sm:w-[200px]">
                I Need Blood
              </ActionButton>
              <ActionButton variant="white-orange" size="lg" onClick={() => setOpenModal("donor")} className="w-full sm:w-[200px]">
                Become a Donor
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </section>

      <BloodModals openModal={openModal} onClose={() => setOpenModal(null)} />
    </>
  );
}
