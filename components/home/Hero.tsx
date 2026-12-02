"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Layers, Mail } from "lucide-react";
import { SITE } from "@/lib/projects";
import { SHOWCASES, type Accent } from "@/lib/home";
import Icon from "../Icon";
import { EASE_OUT, GradientBackdrop, MockPanel, ProductChip } from "../ui";

const DWELL_MS = 6500;
const TILE = 64;
const TILE_GAP = 12;

/* fill colour of the active platform tile */
const TILE_FILL: Record<Accent, string> = {
  blue: "#a9d0fb",
  violet: "#cdbcfb",
  teal: "#84dcd6",
  lime: "#dbee9f",
};

const COPY: Record<string, { heading: string; body: string }> = {
  companion: {
    heading: "Coordinate care with one connected platform",
    body: "AI-driven caregiver scheduling, resident care plans, predictive health analytics, and a family portal, all in one place.",
  },
  sentrivax: {
    heading: "Catch silent falls with two sensors that must agree",
    body: "Upper-torso sensing flags the event, footwear corroborates support loss, and caregivers get alerts, lie-time, and clinician-ready summaries.",
  },
  shoreline: {
    heading: "A virtual shoreline where the cane's edge disappears",
    body: "A cane-mounted haptic layer for blind and low-vision users that turns guidance into bounded, advisory cues, and always lets local sensing win.",
  },
  suite: {
    heading: "More ways to care, already in testing",
    body: "Individual Senior Suggestions, Story Creator, Companion Circle, and an AI-glasses adapter for Shoreline Phase 2.",
  },
};

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_OUT, delay },
});

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  const active = SHOWCASES[index];
  const copy = COPY[active.id];

  const go = (next: number, d?: 1 | -1) => {
    const n = (next + SHOWCASES.length) % SHOWCASES.length;
    setDir(d ?? (n > index ? 1 : -1));
    setIndex(n);
  };

  return (
    <section className="px-3 pt-1 sm:px-6">
      <div className="relative overflow-hidden rounded-panel pb-24 pt-20 sm:pt-28">
        <GradientBackdrop />

        <div className="relative mx-auto max-w-4xl px-6 text-center text-magnolia">
          <motion.h1
            {...rise(0)}
            className="display text-[40px] leading-[1.1] sm:text-[56px] lg:text-[72px] lg:leading-[1.1] lg:tracking-[-2px]"
          >
            The work around care,
            <br />
            handled.
          </motion.h1>
          <motion.p {...rise(0.1)} className="mx-auto mt-5 max-w-[600px] text-lg leading-[1.4] text-magnolia/95">
            From AI-driven caregiver scheduling to silent-fall detection and haptic navigation, three platforms
            that keep people safe, connected, and independent.
          </motion.p>

          <motion.div {...rise(0.2)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="#platforms" className="btn-white w-full sm:w-auto">
              <Layers className="h-5 w-5 text-lake" />
              Explore the platforms
            </Link>
            <a href={`mailto:${SITE.contactEmail}`} className="btn-white w-full sm:w-auto">
              <Mail className="h-5 w-5 text-tangerine" />
              Talk to the team
            </a>
          </motion.div>
          <motion.p {...rise(0.3)} className="mt-4 text-xs text-magnolia/90">
            <a href={`mailto:${SITE.contactEmail}?subject=Pilot%20partnership`} className="underline underline-offset-2">
              Become a pilot partner
            </a>{" "}
            • Investor materials on request
          </motion.p>
        </div>

        {/* product switcher + overlapping card */}
        <motion.div
          {...rise(0.35)}
          className="relative mx-auto mt-12 max-w-[940px] px-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => go(index - 1, -1)}
              className="rounded-full p-2 text-magnolia transition hover:bg-white/15"
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={2.2} />
            </button>

            <div className="relative flex" style={{ gap: TILE_GAP }} role="tablist">
              {/* sliding active tile: moves to the selected platform and fades to its colour */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0"
                initial={false}
                animate={{ x: index * (TILE + TILE_GAP) }}
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
                style={{ width: TILE, height: TILE }}
              >
                {/* stem flaring into the card below */}
                <svg
                  className="absolute left-1/2 -translate-x-1/2 text-magnolia"
                  style={{ top: TILE - 8 }}
                  width="52"
                  height="30"
                  viewBox="0 0 52 30"
                >
                  <path
                    d="M17 0H35V9C35 22 39 30 52 30H0C13 30 17 22 17 9Z"
                    fill="currentColor"
                  />
                </svg>
                <motion.span
                  className="absolute inset-0 rounded-[20px] border-[5px] border-magnolia"
                  initial={false}
                  animate={{ backgroundColor: TILE_FILL[active.accent] }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                />
              </motion.div>

              {SHOWCASES.map((s, i) => {
                const on = i === index;
                return (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={on}
                    aria-label={s.chip}
                    onClick={() => go(i)}
                    className={`relative z-10 flex items-center justify-center rounded-[20px] border-[5px] transition-[background-color,border-color,color] duration-500 ${
                      on
                        ? "border-transparent bg-transparent text-ink"
                        : "border-white/35 bg-white/20 text-white hover:bg-white/30"
                    }`}
                    style={{ width: TILE, height: TILE }}
                  >
                    <Icon name={s.chipIcon} className="h-7 w-7" strokeWidth={1.9} />
                  </button>
                );
              })}
            </div>

            {/* next, with a ring showing time until auto-advance */}
            <button
              onClick={() => go(index + 1, 1)}
              className="relative flex h-12 w-12 items-center justify-center rounded-full text-magnolia transition hover:bg-white/15"
              aria-label="Next"
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="21" fill="none" stroke="white" strokeWidth="2.5" />
                <circle
                  key={index}
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  stroke="#8fc3ff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  style={{
                    animation: `ring-fill ${DWELL_MS}ms linear forwards`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                  onAnimationEnd={() => go(index + 1, 1)}
                />
              </svg>
              <ChevronRight className="h-6 w-6" strokeWidth={2.2} />
            </button>
          </div>

          <div className="relative mt-[22px] overflow-hidden rounded-card bg-magnolia p-6 text-left shadow-float sm:p-10">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={active.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="grid items-center gap-8 md:grid-cols-2"
              >
                <div>
                  <ProductChip label={active.chip} accent={active.accent} badge={active.badge}>
                    <Icon name={active.chipIcon} className="h-3.5 w-3.5" />
                  </ProductChip>
                  <h2 className="display mt-5 text-[30px] leading-[1.12] text-ink sm:text-[36px]">{copy.heading}</h2>
                  <p className="mt-4 leading-relaxed text-ink-muted">{copy.body}</p>
                  <Link
                    href={active.href ?? "#suite"}
                    className="group mt-7 inline-flex items-center gap-2 border-b-2 border-midnight pb-1 text-sm font-medium text-ink"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                </div>
                <MockPanel mock={active.items[0].mock!} accent={active.accent} compact className="min-h-[320px]" />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
