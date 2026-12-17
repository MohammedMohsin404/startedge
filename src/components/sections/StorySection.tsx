import Image from "next/image";
import { STORY_SHARED_DATA } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

/**
 * "Our Story" as one single card (client feedback 2026-12-14):
 * image left, story text right.
 * - Default (homepage): metrics along the bottom of the card.
 * - `variant="about"`: Figma About frame 167:979 — card padding 24,
 *   image 641x507, text column 593, stats inside the right column
 *   left-aligned (values ~56px, labels 14px), body 18px.
 */
export function StoryCardPair({
  showStats = true,
  variant = "default",
}: { showStats?: boolean; variant?: "default" | "about" } = {}) {
  const isAbout = variant === "about";

  const stats = (
    <div
      className={
        isAbout
          ? "grid grid-cols-3 gap-[12px] md:gap-[24px] pt-[8px]"
          : "grid grid-cols-3 gap-[12px] md:gap-[24px] border-t border-[#e7ebed] pt-[28px]"
      }
    >
      {STORY_SHARED_DATA.stats.map((stat, idx) => (
        <div
          key={stat.label}
          className={`flex flex-col gap-[6px] ${
            isAbout ? "items-start text-left" : "items-center text-center"
          } ${
            !isAbout && idx < STORY_SHARED_DATA.stats.length - 1
              ? "border-r-[0.5px] border-[#e7ebed]"
              : ""
          }`}
        >
          <p
            className={`font-display font-medium tabular-nums leading-[1.1] text-[#121212] ${
              isAbout
                ? "text-[clamp(2rem,4vw,3.5rem)] tracking-[-1.4px]"
                : "text-[clamp(1.75rem,3vw,2.5rem)] tracking-[-0.9184px]"
            }`}
          >
            <CountUp value={stat.value} />
          </p>
          <p className="text-[13px] md:text-[14px] font-medium leading-[1.4] tracking-[-0.021px] text-[#45474d]">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );

  return (
    <Reveal
      className={`w-full bg-[#fafafa] border border-[#f2f2f2] rounded-[24px] flex flex-col gap-[32px] md:gap-[40px] ${
        isAbout ? "p-[20px] md:p-[24px]" : "p-[20px] md:p-[32px]"
      }`}
    >
      <div
        className={`grid grid-cols-1 gap-[28px] items-stretch ${
          isAbout
            ? "lg:grid-cols-[minmax(0,641fr)_minmax(0,593fr)] lg:gap-[32px]"
            : "lg:grid-cols-2 lg:gap-[48px]"
        }`}
      >
        <div
          className={`relative rounded-[16px] overflow-hidden ${
            isAbout
              ? "min-h-[300px] sm:min-h-[400px] lg:min-h-[507px]"
              : "min-h-[300px] sm:min-h-[380px] lg:min-h-[440px]"
          }`}
        >
          <Image
            src={STORY_SHARED_DATA.image}
            alt="Startedge agency team collaborating"
            fill
            sizes="(max-width: 1024px) 100vw, 641px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-[24px] py-[4px]">
          <h3 className="font-display font-medium text-[32px] leading-[1.1] tracking-[-0.32px] text-[#121212]">
            {STORY_SHARED_DATA.title}
          </h3>
          <div
            className={`flex flex-col gap-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] ${
              isAbout ? "text-[18px]" : "text-[16px]"
            }`}
          >
            {STORY_SHARED_DATA.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {isAbout && showStats && stats}
        </div>
      </div>

      {!isAbout && showStats && stats}
    </Reveal>
  );
}
