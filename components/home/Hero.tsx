"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Layers, Mail } from "lucide-react";
import { SITE } from "@/lib/projects";
import { SHOWCASES } from "@/lib/home";
import Icon from "../Icon";
import { ACCENTS, EASE_OUT, GradientBackdrop, MockPanel, ProductChip } from "../ui";

const DWELL_MS = 6500;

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
          <div className="flex items-center justify-center gap-2" role="tablist">
            <button
              onClick={() => go(index - 1, -1)}
              className="mr-1 rounded-full p-1.5 text-magnolia transition hover:bg-white/15"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {SHOWCASES.map((s, i) => {
              const on = i === index;
              return (
                <div key={s.id} className="relative">
                  <motion.button
                    role="tab"
                    aria-selected={on}
                    aria-label={s.chip}
                    onClick={() => go(i)}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    className={`relative z-10 flex h-[46px] w-[46px] items-center justify-center rounded-[15px] transition-colors duration-300 ${
                      on ? "bg-magnolia p-[3px]" : "bg-white/30 ring-2 ring-inset ring-white/70"
                    }`}
                  >
                    <span
                      className={`flex h-full w-full items-center justify-center rounded-[12px] transition-colors duration-300 ${
                        on ? ACCENTS[s.accent].chip : ""
                      }`}
                    >
                      <Icon name={s.chipIcon} className="h-[22px] w-[22px]" strokeWidth={1.8} />
                    </span>
                  </motion.button>
                  {on && (
                    <>
                      {/* stem joining the active tab to the card */}
                      <motion.span
                        layoutId="hero-stem"
                        className="absolute left-1/2 top-[40px] z-0 h-[26px] w-[16px] -translate-x-1/2 bg-magnolia"
                      />
                      {/* dwell progress */}
                      <span className="absolute -top-2.5 left-2 right-2 h-[3px] overflow-hidden rounded-full bg-white/25">
                        <span
                          key={index}
                          className="block h-full bg-magnolia"
                          style={{
                            animation: `grow-x ${DWELL_MS}ms linear forwards`,
                            animationPlayState: paused ? "paused" : "running",
                          }}
                          onAnimationEnd={() => go(index + 1, 1)}
                        />
                      </span>
                    </>
                  )}
                </div>
              );
            })}
            <button
              onClick={() => go(index + 1, 1)}
              className="ml-1 rounded-full p-1.5 text-magnolia transition hover:bg-white/15"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mt-[18px] overflow-hidden rounded-card bg-magnolia p-6 text-left shadow-float sm:p-10">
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
