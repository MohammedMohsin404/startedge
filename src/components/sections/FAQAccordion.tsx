"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { FAQItem } from "@/data/faq";
import { Reveal } from "@/components/ui/Reveal";

interface FAQAccordionProps {
  items: FAQItem[];
  eyebrow?: string;
  heading?: string;
  /** Override section padding when the preceding same-bg section
      already supplies bottom spacing (default: spec FAQ py-100). */
  paddingClassName?: string;
}

function renderFormattedAnswer(answer: string, emphasisPhrase?: string) {
  if (!emphasisPhrase || !answer.includes(emphasisPhrase)) {
    return answer;
  }
  const parts = answer.split(emphasisPhrase);
  return (
    <>
      {parts[0]}
      <span className="text-[#ff672c]">{emphasisPhrase}</span>
      {parts.slice(1).join(emphasisPhrase)}
    </>
  );
}

export function FAQAccordion({
  items,
  eyebrow = "FAQ",
  heading = "Frequently asked questions",
  paddingClassName = "py-[72px] md:py-[100px]",
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white w-full">
      <div className={`container-band ${paddingClassName}`}>
        <div className="flex flex-col lg:flex-row items-start gap-[36px] lg:gap-[40px] xl:gap-[60px]">
          <div className="flex flex-col gap-[16px] lg:w-[320px] xl:flex-1 xl:max-w-[420px] shrink-0">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {eyebrow}
            </p>
            <h2 className="font-display font-medium text-[#121212] text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] max-w-[345px]">
              {heading}
            </h2>
          </div>

          <div className="w-full lg:flex-1 lg:max-w-[738px] flex flex-col gap-[16px]">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <Reveal key={item.id} delay={idx * 0.04}>
                <div
                  className={`rounded-[16px] transition-[background-color,border-color,transform] duration-300 ease-out ${
                    isOpen
                      ? "bg-[#fafafa] border border-[#f2f2f2]"
                      : "bg-white border border-transparent hover:bg-[#fafafa]/60 hover:-translate-y-[4px]"
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-[24px] p-[20px] md:p-[24px] text-left cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] rounded-[16px]"
                  >
                    <span className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.2px] text-[#121212]">
                      {item.question}
                    </span>
                    <span className="shrink-0 mt-[2px] w-[24px] h-[24px] flex items-center justify-center">
                      <Image
                        src={isOpen ? "/icons/faq-minus.svg" : "/icons/faq-plus.svg"}
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        className="w-[24px] h-[24px] transition-transform duration-300 ease-out"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-[20px] md:px-[24px] pb-[20px] md:pb-[24px] pr-[44px] md:pr-[68px]">
                          <p className="text-[16px] leading-[1.5] tracking-[-0.2px] text-[#45474d]">
                            {renderFormattedAnswer(item.answer, item.emphasisPhrase)}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
