import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

interface StatItem {
  value: string;
  label: string;
}

interface PositioningStatsSectionProps {
  leadPhrase: string;
  restPhrase: string;
  stats: readonly StatItem[];
  statementMaxWidthClass?: string;
}

export function PositioningStatsSection({
  leadPhrase,
  restPhrase,
  stats,
  statementMaxWidthClass = "max-w-[862px]",
}: PositioningStatsSectionProps) {
  return (
    <section className="bg-[#fafafa] w-full">
      <div className="container-page py-[64px] md:py-[80px] flex flex-col items-center gap-[48px] md:gap-[80px] text-center">
        <Reveal className={statementMaxWidthClass}>
          <p className="font-display font-medium text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-1px] text-[#5e626d]">
            <span className="text-[#ff6a00]">{leadPhrase}</span>{" "}
            <span>{restPhrase}</span>
          </p>
        </Reveal>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 max-w-[960px] mx-auto">
          {stats.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.06}
              className={`flex flex-col items-center justify-center gap-[8px] px-[24px] md:px-[48px] lg:px-[80px] py-[16px] sm:py-0 ${
                idx < stats.length - 1
                  ? "border-b sm:border-b-0 sm:border-r-[0.5px] border-[#e7ebed]"
                  : ""
              }`}
            >
              <p className="font-display font-medium tabular-nums text-[clamp(2.5rem,4.5vw,3.5rem)] leading-[1.1] tracking-[-1.4px] text-[#121212]">
                <CountUp value={stat.value} />
              </p>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
