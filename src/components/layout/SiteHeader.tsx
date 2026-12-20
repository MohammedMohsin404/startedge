"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NAV_ITEMS } from "@/data/site";
import { ButtonLink } from "@/components/ui/Buttons";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/#pricing") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b-[0.5px] border-[#e7ebed]">
      <div className="w-full px-[20px] md:px-[40px] lg:px-[60px] h-[68px] flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-[8px] shrink-0 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] rounded-md"
          aria-label="Startedge home"
        >
          <Image
            src="/icons/logo-mark-navbar.svg"
            alt=""
            width={19}
            height={21}
            unoptimized
            priority
            className="w-[18.56px] h-[20.89px]"
          />
          <span className="font-brand font-semibold text-[20.653px] leading-[1.1] tracking-[-0.4131px] text-[#121212]">
            Startedge
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-[2px] xl:gap-[8px] lg:ml-auto lg:mr-[18px] xl:mr-[26px]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`px-[8px] xl:px-[12px] py-[8px] text-[14px] font-medium leading-[1.5] tracking-[-0.028px] whitespace-nowrap rounded-[8px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] ${
                  active
                    ? "text-[#45474d]"
                    : "text-[#45474d] hover:text-[#121212]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* PNG header CTA is ~36px tall / 99px wide — smaller than the
            ~45px section buttons, so it cannot use ButtonLink size sm
            (min-h-[45px]). Mobile drawer CTA below stays lg size. */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-[37px] px-[12px] py-[8px] gap-[8px] rounded-[8px] bg-[#ff672c] border border-[#ff672c] text-[14px] font-medium leading-[1.5] tracking-[-0.028px] text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#f2581d] hover:border-[#f2581d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] focus-visible:ring-offset-2"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-[8px] text-[#121212] hover:bg-[#fafafa] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </header>

      <AnimatePresence>
      {mobileOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 z-50 bg-white border-t border-[#e7ebed] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  aria-current={active ? "page" : undefined}
                  className={`px-4 py-3.5 text-[16px] font-medium rounded-[8px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] ${
                    active
                      ? "bg-[#fff5f0] text-[#ff672c]"
                      : "text-[#45474d] hover:bg-[#fafafa] hover:text-[#121212]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[#f2f2f2]">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setOpenPath(null)}
            >
              Get started
            </ButtonLink>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
