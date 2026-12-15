"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { FAQItem } from "@/data/faq";
import { Reveal } from "@/components/ui/Reveal";

interface FAQAccordionProps {
  items: FAQItem[];
  eyebrow?: string;
  heading?: string;
}

function renderFormattedAnswer(answer: string, emphasisPhrase?: string) {
  if (!emphasisPhrase || !answer.includes(emphasisPhrase)) {
    return answer;
  }
  const parts = answer.split(emphasisPhrase);
  return (
    <>
      {parts[0]}
      <span className="text-[#ff6a00]">{emphasisPhrase}</span>
      {parts.slice(1).join(emphasisPhrase)}
    </>
  );
}

export function FAQAccordion({
  items,
  eyebrow = "FAQ",
  heading = "Frequently asked questions",
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white w-full">
      <div className="container-band py-[72px] md:py-[100px]">
        <div className="flex flex-col lg:flex-row items-start gap-[36px] lg:gap-[40px] xl:gap-[60px]">
          <div className="flex flex-col gap-[16px] lg:w-[320px] xl:flex-1 xl:max-w-[420px] shrink-0">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff6a00]">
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
                  className={`rounded-[16px] transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#fafafa] border border-[#f2f2f2]"
                      : "bg-white border border-transparent hover:bg-[#fafafa]/60"
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-[24px] p-[20px] md:p-[24px] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a00] rounded-[16px]"
                  >
                    <span className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.2px] text-[#121212]">
                      {item.question}
                    </span>
                    <span className="shrink-0 mt-[2px] w-[20px] h-[20px] flex items-center justify-center">
                      <Image
                        src={isOpen ? "/icons/faq-minus.svg" : "/icons/faq-plus.svg"}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="w-[20px] h-[20px]"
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
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
