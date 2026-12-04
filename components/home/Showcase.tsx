"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Showcase as ShowcaseData } from "@/lib/home";
import Icon from "../Icon";
import { ACCENTS, MockPanel, ProductChip, Reveal, useInView } from "../ui";

const DWELL_MS = 6000;

function Header({ s }: { s: ShowcaseData }) {
  return (
    <Reveal>
      <ProductChip label={s.chip} accent={s.accent} badge={s.badge}>
        <Icon name={s.chipIcon} className="h-3.5 w-3.5" />
      </ProductChip>
      <h2 className="mt-5 font-serif text-[40px] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[52px]">
        {s.heading}
      </h2>
    </Reveal>
  );
}

/* Scroll-driven: the item nearest the middle of the viewport becomes active. */
function ScrollShowcase({ s }: { s: ShowcaseData }) {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const item = s.items[active];

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <Header s={s} />
        <div className="mt-10 border-t border-divider">
          {s.items.map((it, i) => {
            const on = i === active;
            return (
              <div
                key={it.title}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                className={`border-b border-divider py-8 transition-opacity duration-500 lg:flex lg:min-h-[34vh] lg:flex-col lg:justify-center ${
                  on ? "opacity-100" : "lg:opacity-30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon name={it.icon} className="h-5 w-5 text-ink" />
                  <h3 className="text-lg font-medium text-ink">{it.title}</h3>
                </div>
                <div className="mt-3 flex items-start justify-between gap-6">
                  <p className="max-w-md leading-relaxed text-ink-muted">{it.body}</p>
                  {s.href && (
                    <Link
                      href={s.href}
                      aria-label={`Learn more about ${it.title}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#071a310d] text-ink transition hover:bg-midnight hover:text-magnolia"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
                {it.mock && (
                  <div className="mt-6 lg:hidden">
                    <MockPanel mock={it.mock} accent={s.accent} compact />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-260px)]">
          {item.mock && <MockPanel mock={item.mock} accent={s.accent} className="aspect-square" />}
        </div>
      </div>
    </div>
  );
}

/* Auto-advancing list with a progress bar under the active item.
   Sentrivax skips the timer: wheel up moves to the previous slide, wheel down to the next. */
function ProgressShowcase({ s }: { s: ShowcaseData }) {
  const wheelSlides = s.id === "sentrivax";
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 }, false);
  const activeRef = useRef(active);
  activeRef.current = active;
  const item = s.items[active];
  const a = ACCENTS[s.accent];

  useEffect(() => {
    if (!wheelSlides) return;
    const el = ref.current;
    if (!el) return;
    const count = s.items.length;
    let locked = false;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 12) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = activeRef.current + dir;
      if (next < 0 || next >= count) return;
      e.preventDefault();
      if (locked) return;
      locked = true;
      setActive(next);
      window.setTimeout(() => {
        locked = false;
      }, 550);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [wheelSlides, ref, s.items.length]);

  const visual = (
    <Reveal className={s.reverse ? "lg:order-1" : "lg:order-2"}>
      {item.mock && <MockPanel mock={item.mock} accent={s.accent} className="aspect-square" />}
    </Reveal>
  );

  return (
    <div
      ref={ref}
      className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {visual}
      <div className={s.reverse ? "lg:order-2" : "lg:order-1"}>
        <Header s={s} />
        <div className="mt-12">
          {s.items.map((it, i) => {
            const on = i === active;
            return (
              <div key={it.title} className="relative border-b border-divider">
                <button
                  onClick={() => setActive(i)}
                  aria-expanded={on}
                  className="flex w-full items-center gap-3 py-4 text-left"
                >
                  <Icon name={it.icon} className={`h-5 w-5 transition-colors ${on ? "text-ink" : "text-ink-faint"}`} />
                  <span
                    className={`text-lg font-medium transition-colors ${on ? "text-ink" : "text-ink-faint hover:text-ink-muted"}`}
                  >
                    {it.title}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                    on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-md pb-6 pl-8 leading-relaxed text-ink-muted">{it.body}</p>
                  </div>
                </div>
                {on &&
                  (wheelSlides ? (
                    <span className="absolute -bottom-px left-0 right-0 h-[2px]">
                      <span className={`block h-full w-full ${a.bar}`} />
                    </span>
                  ) : (
                    <span className="absolute -bottom-px left-0 right-0 h-[2px]">
                      <span
                        key={`${s.id}-${active}`}
                        className={`block h-full ${a.bar}`}
                        style={{
                          animation: `grow-x ${DWELL_MS}ms linear forwards`,
                          animationPlayState: paused || !inView ? "paused" : "running",
                        }}
                        onAnimationEnd={() => setActive((x) => (x + 1) % s.items.length)}
                      />
                    </span>
                  ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Showcase({ s }: { s: ShowcaseData }) {
  return (
    <section id={s.id} className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
        {s.variant === "scroll" ? <ScrollShowcase s={s} /> : <ProgressShowcase s={s} />}
      </div>
    </section>
  );
}
