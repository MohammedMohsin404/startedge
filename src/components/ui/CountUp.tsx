"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Counts a stat up from 0 when it scrolls into view.
 *
 * RULE (user correction 2026-12-18): CountUp is ONLY for changeable
 * numbers — happy clients, completed projects, businesses served,
 * donors/community counts, years in a stats block. NEVER use it for
 * prices (e.g. ৳15,000 / ৳35,000), ratings (e.g. 4.9/5), or fixed
 * results (e.g. +42% impact figures); render those as fixed text.
 *
 * Supported shapes: "100+", "150+", "2+". Non-numeric values (e.g.
 * "24/7") and reduced-motion users see the final value immediately.
 * The final value is rendered first so no-JS/SSR output stays correct.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const match = /^(\+|৳)?(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)(%|\+|\/5)?$/.exec(value);
  const numericPart = match?.[2] ?? "";
  const target = match ? Number(numericPart.replace(/,/g, "")) : null;
  const prefix = match?.[1] ?? "";
  const suffix = match?.[3] ?? "";
  const decimals = numericPart.includes(".")
    ? numericPart.split(".")[1].length
    : 0;
  const grouped = numericPart.includes(",");

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || target === null || reduceMotion || hasAnimated.current) return;
    hasAnimated.current = true;

    const format = (n: number) => {
      const fixed = n.toFixed(decimals);
      if (!grouped) return fixed;
      const [int, frac] = fixed.split(".");
      const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return frac ? `${withCommas}.${frac}` : withCommas;
    };

    const duration = 1200;
    let raf = 0;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${prefix}${format(target * eased)}${suffix}`);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    setDisplay(`${prefix}${format(0)}${suffix}`);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, prefix, suffix, decimals, grouped, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
