import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "white-solid" | "white-outline";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#ff672c] border border-[#fb5f22] text-white hover:bg-[#f2581d] hover:border-[#f2581d] focus-visible:ring-[#ff672c]",
  outline:
    "bg-white border border-[#fb5f22] text-[#ff672c] hover:bg-[#fff5f0] focus-visible:ring-[#ff672c]",
  "white-solid":
    "bg-white border border-white text-[#ff672c] hover:bg-[#fff5f0] focus-visible:ring-white",
  "white-outline":
    "bg-transparent border border-white text-white hover:bg-white/10 focus-visible:ring-white",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-[16px] py-[12px] text-[14px] tracking-[-0.028px] leading-[1.5]",
  md: "px-[16px] py-[12px] text-[16px] tracking-[-0.032px] leading-[1.5]",
  lg: "px-[24px] py-[12px] text-[16px] tracking-[-0.032px] leading-[1.5]",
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
