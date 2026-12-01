"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STORIES, type Story } from "@/lib/home";
import Icon from "../Icon";
import { EASE_OUT, GradientBackdrop, LightBars, Reveal, useInView } from "../ui";

const DWELL_MS = 7000;

/* slot geometry (desktop): main card is --w wide; side cards sit in fixed slots */
const SLOTS: Record<number, { w: number; h: number; offset: string }> = {
  1: { w: 84, h: 270, offset: "(var(--w) / 2 + 66px)" },
  2: { w: 60, h: 170, offset: "(var(--w) / 2 + 172px)" },
};

function Art({ s, small = false }: { s: Story; small?: boolean }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-linear-to-br ${s.gradient} ${small ? "rounded-[18px]" : "rounded-3xl"}`}>
      {!small && <LightBars count={16} />}
      <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-white/30 blur-2xl" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`flex items-center justify-center bg-white/80 shadow-float backdrop-blur ${
            small ? "h-9 w-9 rounded-xl" : "h-20 w-20 rounded-3xl"
          }`}
        >
          <Icon name={s.icon} className={small ? "h-4 w-4 text-ink" : "h-10 w-10 text-ink"} strokeWidth={1.6} />
        </span>
      </div>
      {!small && (
        <span className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-3 py-1.5 text-sm font-medium text-ink">
          {s.project}
        </span>
      )}
    </div>
  );
}

export default function Stories() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 }, false);
  const n = STORIES.length;
  const go = (i: number) => setActive((i + n) % n);
  const at = (d: number) => STORIES[(active + d + n) % n];
  const s = STORIES[active];

  return (
    <section id="stories" className="relative -mt-12 scroll-mt-12 overflow-hidden pb-28 pt-40">
      <GradientBackdrop />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-magnolia" />

      <Reveal className="relative mx-auto max-w-3xl px-6 text-center text-magnolia">
        <p className="eyebrow text-magnolia">Scenarios</p>
        <h2 className="display mt-5 text-[40px] leading-[1.08] sm:text-[56px]">Real scenarios. Real stakes.</h2>
      </Reveal>

      <div
        ref={ref}
        className="relative mx-auto mt-14 h-[620px] [--w:min(820px,90vw)] sm:h-[480px] sm:[--w:min(860px,64vw)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* side cards + notch connectors (desktop) */}
        {[-2, -1, 1, 2].map((d) => {
          const slot = SLOTS[Math.abs(d)];
          const sign = d < 0 ? "-" : "+";
          const story = at(d);
          return (
            <div key={d} className="hidden sm:block">
              <motion.button
                onClick={() => go(active + d)}
                aria-label={`Show scenario: ${story.scenario}`}
                whileHover={{ scale: 1.04 }}
                className="absolute top-1/2 z-10 rounded-[24px] bg-white p-1.5 shadow-float"
                style={{
                  left: `calc(50% ${sign} ${slot.offset})`,
                  width: slot.w,
                  height: slot.h,
                  x: "-50%",
                  y: "-50%",
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={story.scenario}
                    className="h-full w-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Art s={story} small />
                  </motion.div>
                </AnimatePresence>
              </motion.button>
              {/* notch between this card and its inner neighbour */}
              <span
                aria-hidden="true"
                className="absolute top-1/2 z-0 h-[30px] w-[36px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                style={{
                  left: `calc(50% ${sign} ${Math.abs(d) === 1 ? "(var(--w) / 2 + 12px)" : "(var(--w) / 2 + 124px)"})`,
                }}
              />
            </div>
          );
        })}

        {/* main card */}
        <div className="absolute left-1/2 top-1/2 z-20 h-full w-[var(--w)] -translate-x-1/2 -translate-y-1/2 rounded-card bg-white p-3 shadow-float sm:h-[460px] overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.scenario}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="grid h-full gap-4 sm:grid-cols-2 sm:grid-rows-1"
            >
              <div className="order-2 flex flex-col justify-between p-4 sm:order-1 sm:p-6">
                <div>
                  <p className="display text-[32px] leading-[1.1] text-ink">{s.stat}</p>
                  <p className="display mt-1 text-[20px] leading-[1.25] text-ink-faint">{s.statLabel}</p>
                </div>
                <div>
                  <p className="font-serif text-[18px] font-medium leading-[1.4] text-ink lg:text-[19px]">
                    “{s.text}”
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-md bg-[#071a310d] px-2.5 py-1 text-xs font-medium text-[#3d464e]">
                      {s.scenario}
                    </span>
                    <span className="rounded-md bg-[#071a310d] px-2.5 py-1 text-xs font-medium text-[#3d464e]">
                      Design scenario · {s.project}
                    </span>
                  </div>
                </div>
              </div>
              <div className="order-1 h-44 min-h-0 sm:order-2 sm:h-full">
                <Art s={s} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* pill progress indicator */}
      <div className="relative mt-10 flex items-center justify-center gap-2">
        <button onClick={() => go(active - 1)} aria-label="Previous scenario" className="mr-2 rounded-full p-1.5 text-ink hover:bg-white/60">
          <ChevronLeft className="h-5 w-5" />
        </button>
        {STORIES.map((st, i) => (
          <button
            key={st.scenario}
            onClick={() => go(i)}
            aria-label={`Scenario ${i + 1}`}
            className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${
              i === active ? "w-16 bg-[#071a311a]" : "w-2 bg-[#071a3133] hover:bg-[#071a3166]"
            }`}
          >
            {i === active && (
              <span
                key={active}
                className="absolute inset-y-0 left-0 rounded-full bg-lake"
                style={{
                  animation: `grow-x ${DWELL_MS}ms linear forwards`,
                  animationPlayState: paused || !inView ? "paused" : "running",
                }}
                onAnimationEnd={() => go(active + 1)}
              />
            )}
          </button>
        ))}
        <button onClick={() => go(active + 1)} aria-label="Next scenario" className="ml-2 rounded-full p-1.5 text-ink hover:bg-white/60">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
