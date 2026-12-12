import Image from "next/image";
import { CLIENT_REVIEWS_DATA } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

export function ClientReviewsSection() {
  return (
    <section className="bg-[#fafafa] w-full overflow-hidden">
      <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
        <Reveal className="flex flex-col items-start gap-[16px]">
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff6a00]">
            {CLIENT_REVIEWS_DATA.eyebrow}
          </p>
          <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212] max-w-[546px]">
            {CLIENT_REVIEWS_DATA.heading}
          </h2>
        </Reveal>

        <div className="relative -mx-5 px-5 md:mx-0 md:px-0">
          <div className="flex gap-[24px] overflow-x-auto pb-2 snap-x snap-mandatory xl:overflow-visible">
            {CLIENT_REVIEWS_DATA.items.map((review) => {
              if (review.variant === "photo" && review.backgroundImage) {
                return (
                  <article
                    key={review.id}
                    className="relative snap-start shrink-0 w-[300px] sm:w-[340px] xl:w-[360px] h-[390px] sm:h-[413px] rounded-[16px] p-[24px] overflow-hidden flex flex-col justify-end"
                  >
                    <Image
                      src={review.backgroundImage}
                      alt={`${review.author}, ${review.role}`}
                      fill
                      sizes="360px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#000000]/40"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-4 w-full">
                      <div>
                        <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-white">
                          {review.author}
                        </p>
                        <p className="text-[14px] font-medium leading-[1.5] tracking-[-0.028px] text-[#e0e0e0]">
                          {review.role}
                        </p>
                      </div>
                      <Image
                        src={review.logo}
                        alt={review.logoAlt}
                        width={88}
                        height={28}
                        unoptimized
                        className="h-[28px] w-auto object-contain shrink-0"
                      />
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={review.id}
                  className="snap-start shrink-0 w-[300px] sm:w-[340px] xl:w-[360px] h-[390px] sm:h-[413px] bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] flex flex-col items-start justify-between gap-4"
                >
                  <div className="flex flex-col gap-[20px] items-start w-full">
                    {review.avatar && (
                      <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden shrink-0">
                        <Image
                          src={review.avatar}
                          alt={review.author}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#121212]">
                      {review.quote}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 w-full">
                    <div>
                      <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#121212]">
                        {review.author}
                      </p>
                      <p className="text-[14px] font-medium leading-[1.5] tracking-[-0.028px] text-[#45474d]">
                        {review.role}
                      </p>
                    </div>
                    <Image
                      src={review.logo}
                      alt={review.logoAlt}
                      width={88}
                      height={28}
                      unoptimized
                      className="h-[28px] w-auto object-contain shrink-0"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            className="hidden xl:block pointer-events-none absolute inset-y-0 -right-[60px] w-[140px] bg-gradient-to-r from-[#fafafa]/0 to-[#fafafa]"
          />
        </div>
      </div>
    </section>
  );
}
