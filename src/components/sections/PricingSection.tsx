"use client";

import Image from "next/image";
import { useState } from "react";
import { PRICING_SECTION, type PricingTabKey } from "@/data/pricing";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<PricingTabKey>("development");

  return (
    <section id="pricing" className="bg-[#171717] w-full text-white scroll-mt-[68px]">
      <div className="container-page py-[72px] md:py-[80px] flex flex-col items-start gap-[48px] md:gap-[80px]">
        <Reveal className="flex flex-col items-start text-left gap-[16px] max-w-[568px]">
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
            {PRICING_SECTION.eyebrow}
          </p>
          <div className="flex flex-col items-start gap-[20px]">
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-white">
              {PRICING_SECTION.heading}
            </h2>
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] max-w-[476px]">
              {PRICING_SECTION.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="w-full flex flex-col items-start gap-[24px]">
          <div
            role="tablist"
            aria-label="Pricing categories"
            className="bg-white border border-[#f2f2f2] rounded-[12px] p-[4px] inline-flex items-center gap-[8px]"
          >
            {PRICING_SECTION.tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[45px] px-[16px] py-[10px] rounded-[8px] text-[14px] font-medium leading-[1.5] tracking-[-0.028px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] ${
                    selected
                      ? "bg-[#ff672c] border border-[#ff672c] text-white"
                      : "bg-transparent border border-transparent text-[#45474d] hover:text-[#121212]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === "development" ? (
            <div className="w-full max-w-[766px] bg-[#1a1a1a] border border-white/10 rounded-[24px] p-[16px] md:p-[24px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] items-stretch">
                {PRICING_SECTION.developmentPlans.map((plan) => {
                  const isLight = plan.variant === "light";
                  return (
                    <div
                      key={plan.id}
                      className={`rounded-[16px] p-[24px] h-full flex flex-col gap-[36px] min-h-[425px] transition-transform duration-300 ease-out hover:-translate-y-[4px] ${
                        isLight
                          ? "bg-white text-[#121212]"
                          : "bg-[#1a1a1a] border border-white/10 text-white"
                      }`}
                    >
                      <div className="flex flex-col gap-[24px]">
                        <div className="flex flex-col gap-[12px]">
                          <h3
                            className={`font-display font-medium text-[20px] leading-[1.1] tracking-[-0.5px] ${
                              isLight ? "text-[#121212]" : "text-white"
                            }`}
                          >
                            {plan.name}
                          </h3>
                          <p
                            className={`text-[14px] font-medium leading-[1.5] tracking-[-0.028px] line-clamp-2 min-h-[42px] ${
                              isLight ? "text-[#45474d]" : "text-[#e0e0e0]"
                            }`}
                          >
                            {plan.description}
                          </p>
                        </div>

                        <div
                          className={`pb-[16px] border-b-[0.5px] ${
                            isLight ? "border-[#e0e0e0]" : "border-[#45474d]"
                          }`}
                        >
                          <p
                            className={`font-display font-medium tabular-nums text-[32px] leading-[1.1] tracking-[-0.8px] ${
                              isLight ? "text-[#121212]" : "text-white"
                            }`}
                          >
                            {/* Fixed price — no CountUp (user correction 2026-12-18) */}
                            {plan.priceDisplay}
                          </p>
                        </div>

                        <ul className="flex flex-col gap-[12px]">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-[12px]">
                              <Image
                                src={
                                  isLight
                                    ? "/icons/check-light-card.svg"
                                    : "/icons/check-dark-card.svg"
                                }
                                alt=""
                                width={20}
                                height={20}
                                unoptimized
                                className="w-[20px] h-[20px] shrink-0 mt-[2px]"
                              />
                              <span
                                className={`text-[16px] font-medium leading-[1.5] tracking-[-0.032px] ${
                                  isLight ? "text-[#45474d]" : "text-white"
                                }`}
                              >
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ButtonLink
                        href={`/contact?plan=${plan.slug}`}
                        variant={plan.id === "basic" ? "white-orange" : "primary"}
                        size="sm"
                        className="w-full mt-auto"
                      >
                        {plan.ctaLabel}
                      </ButtonLink>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="w-full max-w-[766px] bg-[#1a1a1a] border border-white/10 rounded-[24px] p-[28px] md:p-[48px] text-left flex flex-col items-start gap-[24px]">
              <span className="inline-flex items-center px-[12px] py-[6px] rounded-[8px] bg-[#ff672c]/15 text-[#ff672c] text-[14px] font-medium">
                Custom Quote
              </span>
              <h3 className="font-display font-medium text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.6px] text-white max-w-[460px]">
                {PRICING_SECTION.marketingQuote.heading}
              </h3>
              <p className="text-[16px] leading-[1.5] text-[#e0e0e0] max-w-[540px]">
                {PRICING_SECTION.marketingQuote.description}
              </p>
              <ButtonLink
                href={PRICING_SECTION.marketingQuote.ctaHref}
                variant="primary"
                size="lg"
              >
                {PRICING_SECTION.marketingQuote.ctaLabel}
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
