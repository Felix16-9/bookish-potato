"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductPage, ProductSummary } from "@/lib/content";
import { Asset } from "../assets/Assets";
import { MockView } from "../mocks/Mocks";
import { EASE, Stage } from "../mocks/Stage";
import { useInView } from "../ui";
import { Eyebrow, SerifH2 } from "./shared";

/* D: mirrored (media left), auto-advances every 6s. The 2px progress bar is a CSS
   grow-x animation; when it ends we advance. It pauses while off-screen. */
export default function PlatformAccordion({
  data,
  product,
}: {
  data: ProductPage["platform"];
  product: ProductSummary;
}) {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.35 }, false);
  const n = data.items.length;
  const item = data.items[active];

  return (
    <section ref={ref} className="px-6 py-20 desk:py-32">
      <div className="mx-auto grid max-w-[1040px] items-center gap-12 desk:grid-cols-2 desk:gap-[72px]">
        <Stage
          palette={product.palette}
          mockKey={`a${active}`}
          className="order-2 aspect-square w-full rounded-[28px] desk:order-1 desk:rounded-[40px]"
        >
          <MockView spec={item.mock} />
        </Stage>

        <div className="order-1 desk:order-2">
          {data.eyebrow && <Eyebrow className="mb-2">{data.eyebrow}</Eyebrow>}
          <SerifH2 className="mb-8">{data.title}</SerifH2>
          <ul>
            {data.items.map((it, i) => {
              const on = i === active;
              return (
                <li key={it.title} className="relative">
                  {/* track + progress */}
                  <div className="h-[2px] w-full bg-[rgba(7,26,49,.2)]">
                    {on && (
                      <div
                        key={`bar-${active}`}
                        className="h-full"
                        style={{
                          background: product.color,
                          animation: "grow-x 6s linear forwards",
                          animationPlayState: inView ? "running" : "paused",
                        }}
                        onAnimationEnd={() => setActive((a) => (a + 1) % n)}
                      />
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className={`flex w-full items-center gap-2.5 py-5 text-left text-lg font-medium transition-opacity duration-300 ${
                      on ? "opacity-100" : "opacity-50 hover:opacity-80"
                    }`}
                  >
                    <Asset k={it.icon} className="h-5 w-5" />
                    {it.title}
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden text-sm leading-relaxed text-steel"
                      >
                        <span className="block pb-6">{it.body}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
