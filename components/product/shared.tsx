"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Cta } from "@/lib/content";

/** Pinned / scroll-driven layouts only run at ≥861px (SPEC: single column under 860px). */
export const WIDE = "(min-width: 861px)";

export function useMedia(query: string, initial = true) {
  const [match, setMatch] = useState(initial);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

/* Buttons (SPEC §1 "Buttons and chips", measured): radius 20, 12px 20px, 16/500, 2px border, 0.15s. */
const CTA_STYLE: Record<Cta["style"], string> = {
  light: "bg-magnolia text-midnight hover:bg-white",
  ghost: "border-magnolia/60 text-magnolia hover:bg-magnolia/20",
  dark: "bg-midnight text-magnolia hover:bg-navy",
  outline: "border-midnight text-midnight hover:bg-[#071a310d]",
};

export function CtaButton({ cta, size = "md" }: { cta: Cta; size?: "md" | "sm" }) {
  const cls = `inline-flex items-center justify-center rounded-[20px] border-2 border-transparent font-medium transition-colors duration-150 ease-[cubic-bezier(.4,0,.2,1)] active:scale-[.98] ${
    size === "md" ? "px-5 py-3 text-base" : "px-4 py-2 text-sm"
  } ${CTA_STYLE[cta.style]}`;
  return cta.href.startsWith("/") ? (
    <Link href={cta.href} className={cls}>
      {cta.label}
    </Link>
  ) : (
    <a href={cta.href} className={cls}>
      {cta.label}
    </a>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-xs font-medium uppercase tracking-[0.08em] ${className}`}>{children}</p>;
}

/** Serif section heading, 48px (capabilities, platform, FAQ). */
export function SerifH2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-ink desk:text-[48px] ${className}`}>
      {children}
    </h2>
  );
}

/** Display sans section heading, 60px (how it works, platform cards, bands). */
export function SansH2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`display text-[36px] leading-[1.1] desk:text-[60px] ${className}`}>{children}</h2>
  );
}
