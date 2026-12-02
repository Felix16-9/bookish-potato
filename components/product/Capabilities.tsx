"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import type { ProductPage } from "@/lib/content";
import type { Palette } from "@/lib/mock-types";
import { Asset } from "../assets/Assets";
import { MockView } from "../mocks/Mocks";
import { EASE, Stage } from "../mocks/Stage";
import { Eyebrow, SerifH2, useMedia, WIDE } from "./shared";

/* B: scroll-jacked. Section height = 100vh + n×45vh; the inner grid pins and each
   scroll step activates the next item. The list slides so the active item sits
   under the divider; earlier items clip away, later ones sit at 35% opacity. */
export default function Capabilities({ data, palette }: { data: ProductPage["capabilities"]; palette: Palette }) {
  const wide = useMedia(WIDE);
  const n = data.items.length;
  const secRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [offsets, setOffsets] = useState<number[]>([]);

  const { scrollYProgress } = useScroll({ target: secRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (wide) setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });

  useEffect(() => {
    const measure = () => setOffsets(itemRefs.current.map((el) => el?.offsetTop ?? 0));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [wide]);

  const go = (i: number) => {
    const el = secRef.current;
    if (!el || !wide) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / n) * range, behavior: "smooth" });
  };

  const head = (
    <div className="border-b border-divider pb-8">
      <Eyebrow className="mb-2">{data.eyebrow}</Eyebrow>
      <SerifH2>{data.title}</SerifH2>
    </div>
  );

  /* ---------- narrow: normal flow, every item with its own media ---------- */
  if (!wide) {
    return (
      <section className="px-6 py-20">
        <div className="mx-auto max-w-[560px]">
          {head}
          {data.items.map((it, i) => (
            <div key={it.title} className="border-b border-divider py-8">
              <h3 className="flex items-center gap-2.5 text-lg font-medium">
                <Asset k={it.icon} className="h-5 w-5" />
                {it.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-steel">{it.body}</p>
              <Stage palette={palette} mockKey={`m${i}`} play="view" className="mt-6 aspect-square rounded-[28px]">
                <MockView spec={it.mock} />
              </Stage>
            </div>
          ))}
        </div>
      </section>
    );
  }

  /* ---------- wide: pinned ---------- */
  return (
    <section ref={secRef} className="relative" style={{ height: `calc(100vh + ${n * 45}vh)` }}>
      <div className="sticky top-0 flex h-screen items-center px-6 pt-16">
        <div className="mx-auto grid w-full max-w-[1040px] grid-cols-2 items-center gap-[72px]">
          <div>
            {head}
            <div className="relative h-[min(44vh,360px)] overflow-hidden">
              <motion.div animate={{ y: -(offsets[active] ?? 0) }} transition={{ duration: 0.6, ease: EASE }}>
                {data.items.map((it, i) => (
                  <div
                    key={it.title}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    onClick={() => go(i)}
                    className={`cursor-pointer border-b border-divider py-7 transition-opacity duration-300 ${
                      i === active ? "opacity-100" : "opacity-35"
                    }`}
                  >
                    <h3 className="flex items-center gap-2.5 text-lg font-medium">
                      <Asset k={it.icon} className="h-5 w-5" />
                      {it.title}
                    </h3>
                    <p className="mt-2.5 max-w-[440px] text-sm leading-relaxed text-steel">{it.body}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
          <Stage palette={palette} mockKey={`m${active}`} className="aspect-square w-full rounded-[40px]">
            <MockView spec={data.items[active].mock} />
          </Stage>
        </div>
      </div>
    </section>
  );
}
