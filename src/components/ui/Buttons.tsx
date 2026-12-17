import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "outline"
  | "white-solid"
  | "white-outline"
  | "orange-outline"
  | "donor-outline"
  | "white-orange";
type ButtonSize = "sm" | "md" | "lg";

/**
 * Client feedback (2026-12-14): one secondary-button rule site-wide.
 * - `outline` = secondary on light sections: gray background.
 * - `white-solid` / `white-outline` = secondary on dark sections: white background.
 * Secondary text is black; on hover ONLY the text turns orange —
 * the background never changes.
 */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#ff672c] border border-[#fb5f22] text-white hover:bg-[#f2581d] hover:border-[#f2581d] focus-visible:ring-[#ff672c]",
  outline:
    "bg-[#f2f2f2] border border-[#f2f2f2] text-[#121212] hover:text-[#ff672c] focus-visible:ring-[#ff672c]",
  "white-solid":
    "bg-white border border-white text-[#121212] hover:text-[#ff672c] focus-visible:ring-white",
  "white-outline":
    "bg-white border border-white text-[#121212] hover:text-[#ff672c] focus-visible:ring-white",
  /* Hero-only "View our work" (user correction 2026-12-18): orange
     border AND orange text at rest, fills orange with white text on
     hover. #FF6A00 kept for this variant per user direction. The base
     transition-all duration-200 animates background + text color. */
  "orange-outline":
    "bg-white border border-[#FF6A00] text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white focus-visible:ring-[#FF6A00]",
  /* Blood "Become a Donor" (user correction 2026-12-18): white bg,
     orange border + orange text at rest; hover fills orange with
     BLACK text. Brand orange #ff672c (not hero #FF6A00). */
  "donor-outline":
    "bg-white border border-[#ff672c] text-[#ff672c] hover:bg-[#ff672c] hover:text-[#121212] focus-visible:ring-[#ff672c]",
  /* Pricing Basic plan (user instruction 2026-12-18): secondary style,
     white background with orange text; subtle tint on hover. */
  "white-orange":
    "bg-white border border-white text-[#ff672c] hover:bg-[#fff3eb] hover:border-[#fff3eb] hover:text-[#f2581d] focus-visible:ring-[#ff672c]",
};

/* Button height brought to ~45px per client feedback (was 37px in Figma). */
const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[45px] px-[16px] py-[11px] text-[14px] tracking-[-0.028px] leading-[1.5]",
  md: "min-h-[45px] px-[20px] py-[10px] text-[16px] tracking-[-0.032px] leading-[1.5]",
  lg: "min-h-[45px] px-[24px] py-[10px] text-[16px] tracking-[-0.032px] leading-[1.5]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center rounded-[8px] font-medium whitespace-nowrap transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer select-none";

interface ButtonLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ActionButton({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
