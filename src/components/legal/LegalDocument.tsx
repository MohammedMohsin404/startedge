import type { LegalSection } from "@/data/legal";
import { SITE_CONFIG } from "@/data/site";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";

interface LegalDocumentProps {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalDocument({
  title,
  lastUpdated,
  sections,
}: LegalDocumentProps) {
  return (
    <>
      <section className="bg-[#fafafa] w-full">
        {/* Header text left-aligned (user correction 2026-12-18; no
            centering evidence in design-spec for Figma 359:2909/359:3170
            — unverified). It sits in the same spec'd 852px centered
            reading column as the body below, text flush left. */}
        <div className="container-band py-[64px] md:py-[72px] flex flex-col items-center">
          <div className="w-full max-w-[852px] flex flex-col items-start gap-[16px]">
          <h1 className="font-display font-medium text-[clamp(2.375rem,5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
            {title}
          </h1>
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
            Last Updated:{" "}
            <span className="text-[#121212]">{lastUpdated}</span>
          </p>
          </div>
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-band pt-[48px] pb-[72px] md:pb-[80px] flex flex-col items-center">
          <div className="w-full max-w-[852px] flex flex-col gap-[32px]">
            {sections.map((section, idx) => (
              <Reveal key={section.title} delay={Math.min(idx, 4) * 0.04}>
              <article className="flex flex-col gap-[20px]">
                <h2 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212]">
                  {section.title}
                </h2>

                <div className="flex flex-col gap-[12px] text-[16px] leading-[1.5] tracking-[-0.2px] text-[#45474d]">
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {section.list && (
                    <ul className="flex flex-col gap-[8px] list-disc pl-[24px]">
                      {section.list.map((item, idx) => (
                        <li key={`${section.title}-${idx}`} className="py-[2px]">
                          {item.label ? (
                            <>
                              <span className="text-[#121212] font-medium">
                                {item.label}
                              </span>{" "}
                              {item.text}
                            </>
                          ) : (
                            item.text
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.closingParagraph && (
                    <p>{section.closingParagraph}</p>
                  )}

                  {section.showContactBlock && (
                    <div className="mt-[4px] bg-[#fafafa] border border-[#f2f2f2] rounded-[16px] p-[20px] transition-transform duration-300 ease-out hover:-translate-y-[4px] flex flex-col gap-[6px] text-[#121212]">
                      <p className="font-medium">{SITE_CONFIG.name}</p>
                      <p className="text-[#45474d]">{SITE_CONFIG.contact.address}</p>
                      <p className="text-[#45474d]">
                        Email:{" "}
<a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-[#ff672c] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]">
                          {SITE_CONFIG.contact.email}
                        </a>
                      </p>
                      <p className="text-[#45474d]">
                        Phone:{" "}
<a href={SITE_CONFIG.contact.phoneHref} className="hover:text-[#ff672c] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]">
                          {SITE_CONFIG.contact.phone}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
