import Image from "next/image";
import { STORY_SHARED_DATA } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

/**
 * "Our Story" as one single card (client feedback 2026-12-14):
 * image left, story text right, metrics along the bottom of the card.
 */
export function StoryCardPair({ showStats = true }: { showStats?: boolean } = {}) {
  return (
    <Reveal className="w-full bg-[#fafafa] border border-[#f2f2f2] rounded-[24px] p-[20px] md:p-[32px] flex flex-col gap-[32px] md:gap-[40px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] lg:gap-[48px] items-stretch">
        <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-[16px] overflow-hidden">
          <Image
            src={STORY_SHARED_DATA.image}
            alt="Startedge agency team collaborating"
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-[24px] py-[4px]">
          <h3 className="font-display font-medium text-[32px] leading-[1.1] tracking-[-0.32px] text-[#121212]">
            {STORY_SHARED_DATA.title}
          </h3>
          <div className="flex flex-col gap-[16px] text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
            {STORY_SHARED_DATA.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      {showStats && (
        <div className="grid grid-cols-3 gap-[12px] md:gap-[24px] border-t border-[#e7ebed] pt-[28px]">
          {STORY_SHARED_DATA.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center gap-[6px] ${
                idx < STORY_SHARED_DATA.stats.length - 1
                  ? "border-r-[0.5px] border-[#e7ebed]"
                  : ""
              }`}
            >
              <p className="font-display font-medium tabular-nums text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.9184px] text-[#121212]">
                <CountUp value={stat.value} />
              </p>
              <p className="text-[13px] md:text-[14px] font-medium leading-[1.4] tracking-[-0.021px] text-[#45474d]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </Reveal>
  );
}
