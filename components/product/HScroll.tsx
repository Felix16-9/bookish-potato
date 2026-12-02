"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMedia, WIDE } from "./shared";

/* Pinned horizontal scroller (SPEC §3): the section is 100vh + the track's overflow
   tall; while it is pinned, vertical scroll drives the track's translateX.
   Under 860px it falls back to a plain vertical stack. */
export default function HScroll({
  id,
  head,
  children,
  className = "",
}: {
  id?: string;
  head: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const wide = useMedia(WIDE);
  const secRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [extra, setExtra] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !wide) return;
    const measure = () => setExtra(Math.max(0, el.scrollWidth - window.innerWidth * 0.75));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [wide]);

  const { scrollYProgress } = useScroll({ target: secRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -extra]);

  if (!wide) {
    return (
      <section id={id} className={`px-6 py-20 ${className}`}>
        <div className="mx-auto max-w-[560px]">
          <div className="mb-10">{head}</div>
          <div className="flex flex-col gap-12">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} ref={secRef} className={`relative ${className}`} style={{ height: `calc(100vh + ${extra}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <div className="mx-auto mb-12 w-full max-w-[1040px] px-6">{head}</div>
        <motion.div
          ref={trackRef}
          style={{ x, paddingLeft: "max(24px, calc(50vw - 520px))" }}
          className="flex w-max gap-8 pr-[12vw]"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
