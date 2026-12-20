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
 * Owner rule (2026-12-20, screenshot): ALL secondary buttons identical —
 * white background, #45474d border + text; on hover ONLY text and border
 * turn #ff672c, background never changes. Applies to every secondary
 * variant (outline, white-solid, white-outline, orange-outline,
 * donor-outline, white-orange), superseding earlier per-button exceptions.
 */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#ff672c] border border-[#ff672c] text-white hover:bg-[#f2581d] hover:border-[#f2581d] focus-visible:ring-[#ff672c]",
  outline:
    "bg-white border border-[#45474d] text-[#45474d] hover:border-[#ff672c] hover:text-[#ff672c] focus-visible:ring-[#ff672c]",
  "white-solid":
    "bg-white border border-[#45474d] text-[#45474d] hover:border-[#ff672c] hover:text-[#ff672c] focus-visible:ring-[#ff672c]",
  "white-outline":
    "bg-white border border-[#45474d] text-[#45474d] hover:border-[#ff672c] hover:text-[#ff672c] focus-visible:ring-[#ff672c]",
  /* Hero-only "View our work" (user correction 2026-12-18): orange
     border AND orange text at rest, fills orange with white text on
     hover. #FF6A00 kept for this variant per user direction. The base
     transition-all duration-200 animates background + text color. */
  "orange-outline":
    "bg-white border border-[#45474d] text-[#45474d] hover:border-[#ff672c] hover:text-[#ff672c] focus-visible:ring-[#ff672c]",
  /* Blood "Become a Donor" (user correction 2026-12-18): white bg,
     orange border + orange text at rest; hover fills orange with
     BLACK text. Brand orange #ff672c (not hero #FF6A00). */
  "donor-outline":
    "bg-white border border-[#45474d] text-[#45474d] hover:border-[#ff672c] hover:text-[#ff672c] focus-visible:ring-[#ff672c]",
  /* Pricing Basic plan (user instruction 2026-12-18): secondary style,
     white background with orange text; subtle tint on hover. */
  "white-orange":
    "bg-white border border-[#45474d] text-[#45474d] hover:border-[#ff672c] hover:text-[#ff672c] focus-visible:ring-[#ff672c]",
};

/* Owner spec (2026-12-20): ALL buttons same size — height 37px,
   padding 8px 12px, radius 8px, border 1px, gap 8px, text 14px.
   Width stays auto (spec width 100 would truncate long labels). */
const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-[37px] px-[12px] py-[8px] text-[14px] tracking-[-0.028px] leading-[1.5]",
  md: "h-[37px] px-[12px] py-[8px] text-[14px] tracking-[-0.028px] leading-[1.5]",
  lg: "h-[37px] px-[12px] py-[8px] text-[14px] tracking-[-0.028px] leading-[1.5]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-[8px] rounded-[8px] font-medium whitespace-nowrap transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer select-none";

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
