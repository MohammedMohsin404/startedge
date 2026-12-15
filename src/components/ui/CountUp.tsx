"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Counts a stat like "100+" up from 0 when it scrolls into view
 * (client feedback 2026-12-14). Non-numeric values (e.g. "24/7")
 * and reduced-motion users see the final value immediately.
 * The final value is rendered first so no-JS/SSR output stays correct.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const match = /^(\d+)(\+|%)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || target === null || reduceMotion || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 1200;
    let raf = 0;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${Math.round(target * eased)}${suffix}`);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    setDisplay(`0${suffix}`);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, suffix, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
