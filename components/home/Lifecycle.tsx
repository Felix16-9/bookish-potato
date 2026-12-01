"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LIFECYCLE } from "@/lib/home";
import Icon from "../Icon";
import { EASE_OUT, Notch, Reveal, useInView } from "../ui";

const DWELL_MS = 5500;
const STEP_TILES = ["bg-lime", "bg-sky", "bg-seafoam"];

function Arches({ gradient }: { gradient: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] overflow-hidden" aria-hidden="true">
      <div className={`absolute -left-8 bottom-0 h-[88%] w-[72%] rounded-t-full bg-linear-to-b ${gradient} opacity-45`} />
      <div className={`absolute -right-6 bottom-0 h-[64%] w-[56%] rounded-t-full bg-linear-to-b ${gradient} opacity-35`} />
      <div className="absolute bottom-0 left-[36%] h-[38%] w-[22%] rounded-t-full bg-white" />
    </div>
  );
}

export default function Lifecycle() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="lifecycle" className="scroll-mt-20 px-3 pt-6 sm:px-6">
      <div className="rounded-panel bg-linen px-6 pb-24 pt-24 lg:px-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">AI-assisted care</p>
          <h2 className="display mt-5 text-[40px] leading-[1.08] text-ink sm:text-[56px]">
            Built for people whose work is caring for others
          </h2>
          <p className="mx-auto mt-5 max-w-[600px] text-lg leading-[1.4] text-ink-muted">
            Care moves people forward, but the work around it slows everyone down. These platforms handle the
            moments before, during, and after a care event, so caregivers have more space for what matters.
          </p>
          <Link href="#platforms" className="btn-dark mt-8">
            Explore the platforms
          </Link>
        </Reveal>

        <div
          ref={ref}
          className="mx-auto mt-16 flex max-w-[1040px] flex-col gap-3 md:h-[520px] md:flex-row md:gap-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {LIFECYCLE.map((s, i) => {
            const on = i === active;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.08 }}
                className={`relative min-w-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] md:basis-0 ${
                  on ? "md:grow-[2.4]" : "md:grow"
                }`}
              >
                {/* notch connectors to the next card */}
                {i < LIFECYCLE.length - 1 && (
                  <>
                    <Notch className="-right-[14px] top-[42px] hidden h-[40px] w-[24px] bg-white md:block" />
                    <Notch className="-right-[14px] top-[96px] hidden h-[24px] w-[24px] bg-white md:block" />
                  </>
                )}
                <button
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-expanded={on}
                  className={`relative flex h-full w-full flex-col overflow-hidden rounded-card bg-white text-left transition-shadow duration-500 ${
                    on ? "shadow-elevated" : "hover:shadow-card"
                  }`}
                >
                  {on && inView && (
                    <span className="absolute inset-x-6 top-0 z-10 h-[3px] overflow-hidden rounded-full bg-linen">
                      <span
                        key={active}
                        className="block h-full bg-midnight"
                        style={{
                          animation: `grow-x ${DWELL_MS}ms linear forwards`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        onAnimationEnd={() => setActive((a) => (a + 1) % LIFECYCLE.length)}
                      />
                    </span>
                  )}

                  <div className="relative z-10 p-6 sm:p-7">
                    <h3 className="display text-[28px] leading-tight text-ink">{s.title}</h3>
                    <AnimatePresence mode="wait" initial={false}>
                      {on ? (
                        <motion.div
                          key="open"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1, transition: { delay: 0.2, duration: 0.4 } }}
                          exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        >
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">{s.body}</p>
                          <ul className="relative mt-5 space-y-3.5">
                            <span className="absolute bottom-3 left-[11px] top-3 w-px border-l border-dashed border-silver" />
                            {s.steps.map((st, k) => (
                              <motion.li
                                key={st.label}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + k * 0.1, duration: 0.35, ease: EASE_OUT }}
                                className="relative flex items-center gap-3 text-sm text-ink"
                              >
                                <span className={`flex h-6 w-6 items-center justify-center rounded-md ${STEP_TILES[k]}`}>
                                  <Icon name={st.icon} className="h-3.5 w-3.5 text-ink" />
                                </span>
                                {st.label}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      ) : (
                        <motion.p
                          key="closed"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="mt-2 max-w-[200px] text-sm leading-relaxed text-ink-muted"
                        >
                          {s.tagline}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {on ? (
                    <motion.div
                      key={`card-${s.title}`}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35, duration: 0.5, ease: EASE_OUT }}
                      className={`relative mx-4 mb-4 mt-auto hidden rounded-3xl bg-linear-to-br p-5 md:block ${s.gradient}`}
                    >
                      <div className="rounded-2xl bg-white p-4 shadow-float ring-[5px] ring-white/50">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime">
                            <Icon name={s.steps[0].icon} className="h-4 w-4 text-avocado" />
                          </span>
                          <div>
                            <p className="text-xs font-medium text-ink">{s.card.from}</p>
                            <p className="text-[10px] text-ink-faint">to care team · just now</p>
                          </div>
                        </div>
                        <p className="mt-3 text-sm font-medium text-ink">{s.card.title}</p>
                        <p className="text-xs text-ink-muted">{s.card.body}</p>
                        <div className="mt-3 flex gap-2">
                          {s.card.chips.map((c) => (
                            <span key={c} className="rounded-md bg-sky px-2.5 py-1 text-[11px] font-medium text-cobalt">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="hidden md:block">
                      <Arches gradient={s.gradient} />
                    </div>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
