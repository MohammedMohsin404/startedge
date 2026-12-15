import Image from "next/image";
import { WHY_CHOOSE_DATA } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseSection() {
  return (
    <section className="bg-[#171717] w-full text-white">
      <div className="container-page py-[72px] md:py-[80px] flex flex-col items-center gap-[48px] md:gap-[80px]">
        <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[568px]">
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff6a00]">
            {WHY_CHOOSE_DATA.eyebrow}
          </p>
          <div className="flex flex-col items-center gap-[20px]">
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-white">
              {WHY_CHOOSE_DATA.heading}
            </h2>
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e0e0e0] max-w-[476px]">
              {WHY_CHOOSE_DATA.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
          {WHY_CHOOSE_DATA.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04} className="h-full">
              <article className="bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full min-h-[260px] md:min-h-[298px] flex flex-col items-start justify-between gap-[32px] transition-transform duration-300 ease-out hover:-translate-y-[4px]">
                <div className="w-[48px] h-[48px] shrink-0">
                  <Image
                    src={item.icon}
                    alt=""
                    width={48}
                    height={48}
                    unoptimized
                    className="w-[48px] h-[48px]"
                  />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] line-clamp-2 min-h-[48px]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
