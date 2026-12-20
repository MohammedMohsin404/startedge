import Image from "next/image";
import Link from "next/link";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#171717] text-white w-full overflow-hidden">
      <div className="container-band pt-[72px] md:pt-[100px] pb-[28px] md:pb-[40px] flex flex-col gap-[40px]">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-[48px]">
          <div className="flex flex-col gap-[24px] max-w-[336px]">
            <Link
              href="/"
              className="inline-flex items-center gap-[8px] w-fit transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] rounded-md"
              aria-label="Startedge home"
            >
              <Image
                src="/icons/logo-mark-footer.svg"
                alt=""
                width={22}
                height={25}
                unoptimized
                loading="eager"
                className="w-[21.66px] h-[24.37px]"
              />
              <span className="font-brand font-semibold text-[24.095px] leading-[1.1] tracking-[-0.4819px] text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="text-[16px] leading-[1.5] tracking-[-0.2px] text-[#aeaeae]">
              {SITE_CONFIG.footerDescription}
            </p>
            <address className="not-italic flex flex-col gap-[6px] text-[15px] leading-[1.55] text-[#aeaeae]">
              <span>{SITE_CONFIG.contact.address}</span>
              <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-white transition-colors duration-200 w-fit rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]">
                {SITE_CONFIG.contact.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white transition-colors duration-200 w-fit rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]">
                {SITE_CONFIG.contact.email}
              </a>
            </address>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-[24px] gap-y-[32px] md:gap-x-[48px] lg:gap-x-[72px]">
            {FOOTER_COLUMNS.map((column) => (
              <div
                key={column.heading}
                className="flex flex-col gap-[16px] min-w-0"
              >
                <h3 className="whitespace-nowrap font-display font-medium text-[18px] leading-[28px] tracking-[-0.2px] text-white">
                  {column.heading}
                </h3>
                <ul className="flex flex-col gap-[12px]">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="whitespace-nowrap text-[15px] sm:text-[16px] leading-[1.5] tracking-[-0.2px] text-[#aeaeae] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] rounded"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-[8px] border-t border-white/10 pt-[20px] text-[14px] text-[#aeaeae]">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Digital agency in Jatrabari, Dhaka, Bangladesh</p>
        </div>

        <div
          aria-hidden="true"
          className="pt-[12px] select-none overflow-hidden flex justify-center"
        >
          <span className="font-brand font-semibold leading-[1.15] tracking-[-0.02em] text-center bg-gradient-to-b from-white from-[16.827%] to-[#171717] bg-clip-text text-transparent text-[clamp(3.75rem,18vw,16.716rem)]">
            {SITE_CONFIG.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
