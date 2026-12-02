"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductPage } from "@/lib/content";
import { Asset } from "../assets/Assets";
import { EASE } from "../mocks/Stage";
import { Reveal, useInView } from "../ui";
import { Eyebrow, SansH2 } from "./shared";

/* E: gradient band that sits under the curled section above (-mt-12), holding
   either a 6s stories carousel or a row of tilted stat cards. */
export default function ProofBand({ data }: { data: ProductPage["proof"] }) {
  return (
    <section className="relative isolate -mt-12 overflow-hidden pb-20 pt-32 desk:pb-28 desk:pt-40">
      <Asset k={data.band} className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="mx-auto max-w-[1040px] px-6">
        <Reveal className="mb-12 text-center">
          <Eyebrow className="mb-3">{data.eyebrow}</Eyebrow>
          <SansH2 className="mx-auto max-w-[720px]">{data.title}</SansH2>
        </Reveal>
        {data.type === "stories" ? <Stories items={data.items} /> : <Stats items={data.items} note={data.note} />}
      </div>
    </section>
  );
}

type StoryItems = Extract<ProductPage["proof"], { type: "stories" }>["items"];
type StatItems = Extract<ProductPage["proof"], { type: "stats" }>["items"];

function Stories({ items }: { items: StoryItems }) {
  const [i, setI] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 }, false);
  const n = items.length;

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6000);
    return () => clearTimeout(t);
  }, [i, inView, n]);

  const s = items[i];
  return (
    <div ref={ref}>
      <div className="grid gap-4 desk:grid-cols-[1fr_200px]">
        <div className="relative min-h-[460px] overflow-hidden rounded-[40px] bg-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="grid h-full desk:grid-cols-[1.2fr_1fr]"
            >
              <div className="flex flex-col gap-6 p-8 desk:p-12">
                <h3 className="text-xl font-medium">{s.headline}</h3>
                <blockquote className="font-serif text-[22px] leading-[1.35] desk:text-[26px]">“{s.quote}”</blockquote>
                <div className="mt-auto flex flex-wrap gap-2">
                  {s.chips.map((c) => (
                    <span key={c} className="rounded-lg bg-linen px-3 py-1 text-xs font-medium text-steel">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <Asset k={s.image} alt="" className="h-64 w-full object-cover desk:h-full" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* side pills */}
        <div className="flex gap-2 overflow-x-auto desk:flex-col">
          {items.map((it, j) => (
            <button
              key={it.headline}
              type="button"
              onClick={() => setI(j)}
              className={`flex flex-none items-center gap-3 rounded-full p-1.5 pr-4 text-left text-xs font-medium transition-colors ${
                j === i ? "bg-white" : "bg-white/50 hover:bg-white/80"
              }`}
            >
              <Asset k={it.image} alt="" className="h-9 w-9 rounded-full object-cover" />
              <span className="line-clamp-2 max-w-[140px]">{it.headline}</span>
            </button>
          ))}
        </div>
      </div>

      {/* segmented progress */}
      <div className="mt-6 flex gap-2">
        {items.map((it, j) => (
          <div key={it.headline} className="h-[2px] flex-1 bg-[rgba(7,26,49,.2)]">
            {j < i && <div className="h-full w-full bg-midnight" />}
            {j === i && (
              <div
                key={`p${i}`}
                className="h-full bg-midnight"
                style={{ animation: "grow-x 6s linear forwards", animationPlayState: inView ? "running" : "paused" }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Stats({ items, note }: { items: StatItems; note?: string }) {
  const tilt = [-3, 2, -1.5, 3];
  return (
    <>
      <div className="grid gap-5 desk:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
        {items.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div
              className="rounded-[32px] bg-white p-8 shadow-float"
              style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}
            >
              <p className="display text-[56px] leading-none" style={{ color: s.color }}>
                {s.value}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-steel">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      {note && <p className="mt-10 text-center text-xs text-steel">{note}</p>}
    </>
  );
}
