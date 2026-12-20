import Image from "next/image";
import { CLIENT_REVIEWS_DATA, type ReviewItem } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Client Reviews — look & feel pixel-matched to Figma copy file
 * gYK5c9EutcnptYVANkFr2B, homepage section node 91:167 (1440 frame):
 * bg #fafafa, py 80, header eyebrow #ff672c 16px + title 48px/546px,
 * 80px gap to cards; cards 360x413, p 24, radius 16, white bg with
 * #f2f2f2 border (photo card: image + black 40% overlay), avatar 40px,
 * quote 16px #121212, author 16px medium, role 16px regular #45474d
 * (#e8e8e8 on photo), logomark 32px wide, 24px card gap, edge fades.
 * User instruction 2026-12-18: all cards move as a continuous ticker
 * (seamless loop, pause on hover, reduced-motion respected via the
 * global rule in globals.css). Review content unchanged.
 * Hover (owner 2026-12-20): ticker pauses, hovered card scales 1.04
 * with NO shadow, siblings dim; Sarah's card crossfades to her photo
 * card — see
 * .reviews-ticker rules in globals.css. Rest state = Figma look
 * above, unchanged. NOTE: Figma hover state unverifiable (Figma MCP
 * quota exhausted); hover treatment is user-directed, not measured.
 */
function ReviewCard({ review }: { review: ReviewItem }) {
  /* Owner rule (2026-12-20): normal = white text card; on hover the
     card enlarges (globals.css scale 1.04, no shadow) and, when a
     photo exists, becomes the full-bleed photo card (dark overlay,
     author/role white bottom-left, light logomark bottom-right).
     Only Sarah Ahmed has a photo asset; others enlarge as text cards
     until the client provides photos. */
  const hasPhoto = Boolean(review.backgroundImage);
  return (
    <article className="review-card group relative shrink-0 w-[320px] sm:w-[360px] h-[413px] bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] overflow-hidden flex flex-col items-start justify-between gap-4">
      {hasPhoto && (
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Image
            src={review.backgroundImage as string}
            alt=""
            fill
            sizes="360px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      <div
        className={`relative z-10 flex flex-col gap-[20px] items-start w-full transition-opacity duration-300 ${
          hasPhoto ? "group-hover:opacity-0" : ""
        }`}
      >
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
        {review.quote && (
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#121212]">
            {review.quote}
          </p>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4 w-full">
        <div>
          <p
            className={`text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#121212] transition-colors duration-300 ${
              hasPhoto ? "group-hover:text-white" : ""
            }`}
          >
            {review.author}
          </p>
          <p
            className={`text-[16px] font-normal leading-[1.5] tracking-[-0.032px] text-[#45474d] transition-colors duration-300 ${
              hasPhoto ? "group-hover:text-[#e8e8e8]" : ""
            }`}
          >
            {review.role}
          </p>
        </div>
        <span className="relative w-[32px] h-[38px] shrink-0">
          <Image
            src={review.logo}
            alt={review.logoAlt}
            width={32}
            height={38}
            unoptimized
            className={`absolute inset-0 w-[32px] h-[38px] object-contain transition-opacity duration-300 ${
              hasPhoto ? "group-hover:opacity-0" : ""
            }`}
          />
          {hasPhoto && (
            <Image
              src={review.logoLight ?? review.logo}
              alt=""
              width={32}
              height={38}
              unoptimized
              className={`absolute inset-0 w-[32px] h-[38px] object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${review.logoLight ? "" : "brightness-0 invert"}`}
            />
          )}
        </span>
      </div>
    </article>
  );
}

export function ClientReviewsSection() {
  /* One ticker half repeats the set twice so it always covers the
     viewport; the track holds two identical halves and translates
     -50% for a seamless loop. The second half is aria-hidden. */
  const half = [...CLIENT_REVIEWS_DATA.items, ...CLIENT_REVIEWS_DATA.items];

  return (
    <section className="bg-[#fafafa] w-full overflow-hidden py-[72px] md:py-[80px]">
      <div className="container-page">
        <Reveal className="flex flex-col items-start gap-[16px]">
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
            {CLIENT_REVIEWS_DATA.eyebrow}
          </p>
          <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212] max-w-[546px]">
            {CLIENT_REVIEWS_DATA.heading}
          </h2>
        </Reveal>
      </div>

      {/* pt/pb give the hover lift+shadow room inside overflow-hidden;
          mt/-mb compensate so rest-state spacing is unchanged */}
      <div className="reviews-ticker relative overflow-hidden ticker-hover-pause mt-[36px] md:mt-[68px] pt-[12px] pb-[20px] -mb-[20px] pl-5 md:pl-10 xl:pl-[60px]">
        <div className="flex w-max animate-ticker-reviews">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex gap-[24px] pr-[24px]"
            >
              {half.map((review, idx) => (
                <ReviewCard key={`${copy}-${idx}-${review.id}`} review={review} />
              ))}
            </div>
          ))}
        </div>

        {/* Figma edge fades (317px wide gradient frames, both sides) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[80px] md:w-[200px] xl:w-[317px] bg-gradient-to-r from-[#fafafa] to-[#fafafa]/0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[80px] md:w-[200px] xl:w-[317px] bg-gradient-to-l from-[#fafafa] to-[#fafafa]/0"
        />
      </div>
    </section>
  );
}
