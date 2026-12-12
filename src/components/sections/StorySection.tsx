import Image from "next/image";
import { STORY_SHARED_DATA } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

export function StoryCardPair({ showStats = true }: { showStats?: boolean } = {}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] w-full items-stretch">
      <Reveal className="relative min-h-[320px] sm:min-h-[400px] lg:min-h-[465px] rounded-[24px] overflow-hidden">
        <Image
          src={STORY_SHARED_DATA.image}
          alt="Startedge agency team collaborating"
          fill
          sizes="(max-width: 1024px) 100vw, 648px"
          className="object-cover"
        />
      </Reveal>

      <Reveal
        delay={0.08}
        className="bg-[#fafafa] border border-[#f2f2f2] rounded-[24px] p-[24px] md:p-[32px] flex flex-col justify-between gap-[36px] min-h-[400px] lg:min-h-[465px]"
      >
        <div className="flex flex-col gap-[24px]">
          <h3 className="font-display font-medium text-[32px] leading-[1.1] tracking-[-0.32px] text-[#121212]">
            {STORY_SHARED_DATA.title}
          </h3>
          <div className="flex flex-col gap-[16px] text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
            {STORY_SHARED_DATA.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {showStats && (
        <div className="grid grid-cols-3 gap-[12px] pt-[12px]">
          {STORY_SHARED_DATA.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-[6px] ${
                idx < STORY_SHARED_DATA.stats.length - 1
                  ? "border-r-[0.5px] border-[#e7ebed] pr-[12px]"
                  : ""
              }`}
            >
              <p className="font-display font-medium tabular-nums text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.9184px] text-[#121212]">
                {stat.value}
              </p>
              <p className="text-[13px] md:text-[14px] font-medium leading-[1.4] tracking-[-0.021px] text-[#45474d]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        )}
      </Reveal>
    </div>
  );
}
