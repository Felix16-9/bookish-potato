"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ProductPage, ProductSummary } from "@/lib/content";
import { Asset } from "../assets/Assets";
import { CtaButton } from "./shared";

/* A: full-bleed panel inset 20px, radius 64, ~776px tall, static gradient <img> background. */
export default function Hero({ product, hero }: { product: ProductSummary; hero: ProductPage["hero"] }) {
  const reduce = useReducedMotion();
  const fade = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: 0.08 * i, ease: [0, 0, 0.2, 1] as const },
        };

  return (
    <section className="relative mx-2.5 grid min-h-[560px] place-items-center overflow-hidden rounded-[32px] text-center text-magnolia desk:mx-5 desk:h-[min(776px,calc(100vh-84px))] desk:min-h-[620px] desk:rounded-[64px]">
      <Asset k={hero.image} className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative z-10 flex max-w-[760px] flex-col items-center gap-6 px-6 py-24">
        <motion.div {...fade(0)} className="flex items-center gap-2 text-lg font-medium">
          <Asset k={product.icon} className="h-6 w-6" />
          {product.name}
          {product.badge && (
            <span className="rounded-lg bg-magnolia/20 px-3 py-1 text-sm font-medium text-magnolia">{product.badge}</span>
          )}
        </motion.div>
        <motion.h1
          {...fade(1)}
          className="display text-[40px] leading-[1.1] tracking-[-0.03em] desk:text-[72px] desk:leading-[79px] desk:tracking-[-2px]"
        >
          {hero.title}
        </motion.h1>
        <motion.p {...fade(2)} className="max-w-[560px] text-lg leading-[1.4] text-magnolia/95">
          {hero.sub}
        </motion.p>
        <motion.div {...fade(3)} className="mt-2 flex flex-wrap justify-center gap-3">
          {hero.ctas.map((c) => (
            <CtaButton key={c.label} cta={c} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
