import Image from "next/image";
import Link from "next/link";
import { HOME_SERVICES } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

export function HomeServicesSection() {
  const rowOne = HOME_SERVICES.slice(0, 3);
  const rowTwo = HOME_SERVICES.slice(3, 5);

  return (
    <section className="bg-white w-full">
      <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
          <div className="flex flex-col gap-[16px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              Our Services
            </p>
            <div className="flex flex-col gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212] max-w-[623px]">
                Complete Digital Solutions Under One Roof
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[545px]">
                Whether you&apos;re launching a startup or scaling an established business, our services are designed to help you succeed online.
              </p>
            </div>
          </div>

          {/* Figma header button: 48px tall, bg/border #ff672c, radius 8, px 16 (cf. Our Portfolio 41:119) */}
          <Link href="/services" className="inline-flex items-center justify-center w-fit shrink-0 h-[48px] px-[16px] rounded-[8px] bg-[#ff672c] border border-[#ff672c] text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#f2581d] hover:border-[#f2581d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] focus-visible:ring-offset-2">
            Learn more
          </Link>
        </Reveal>

        <div className="flex flex-col gap-[16px] w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
            {rowOne.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <Link
                  href={`/services/${service.id === "seo-optimization" ? "seo-services" : service.id}`}
                  className="group relative flex flex-col justify-end h-[360px] md:h-[410px] rounded-[16px] p-[24px] overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                >
                  <Image
                    src={service.image}
                    alt={`${service.title} services by Startedge in Dhaka, Bangladesh`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 430px"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0) 41.35%, rgba(0,0,0,0.35) 66.63%, rgba(0,0,0,0.70) 91.71%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col gap-[8px]">
                    <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-white">
                      {service.title}
                    </h3>
                    <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e8e8e8] line-clamp-2 min-h-[48px]">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
            {rowTwo.map((service, idx) => (
              <Reveal key={service.id} delay={0.04 + idx * 0.04}>
                <Link
                  href={`/services/${service.id === "seo-optimization" ? "seo-services" : service.id}`}
                  className="group relative flex flex-col justify-end h-[360px] md:h-[410px] rounded-[16px] p-[24px] overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                >
                  <Image
                    src={service.image}
                    alt={`${service.title} services by Startedge in Dhaka, Bangladesh`}
                    fill
                    sizes="(max-width: 768px) 100vw, 650px"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0) 41.35%, rgba(0,0,0,0.35) 66.63%, rgba(0,0,0,0.70) 91.71%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col gap-[8px]">
                    <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-white">
                      {service.title}
                    </h3>
                    <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#e8e8e8] line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
