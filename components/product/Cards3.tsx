"use client";

import type { ProductPage } from "@/lib/content";
import { Asset } from "../assets/Assets";
import { Reveal } from "../ui";
import { CtaButton, Eyebrow, SansH2 } from "./shared";

/* Three linen cards with a status chip, plus a CTA row. */
export default function Cards3({ data }: { data: NonNullable<ProductPage["cards"]> }) {
  return (
    <section className="px-6 py-20 desk:py-28">
      <div className="mx-auto max-w-[1040px]">
        <Reveal className="mb-12 flex flex-col gap-6 desk:flex-row desk:items-end desk:justify-between">
          <div>
            <Eyebrow className="mb-3">{data.eyebrow}</Eyebrow>
            <SansH2 className="max-w-[620px]">{data.title}</SansH2>
          </div>
          <div className="flex flex-wrap gap-3">
            {data.ctas.map((c) => (
              <CtaButton key={c.label} cta={c} />
            ))}
          </div>
        </Reveal>
        <div className="grid gap-5 desk:grid-cols-3">
          {data.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <article className="flex h-full flex-col gap-4 rounded-[32px] bg-linen p-8">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white">
                    <Asset k={it.icon} className="h-5 w-5" />
                  </span>
                  {it.chip && (
                    <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-steel">{it.chip}</span>
                  )}
                </div>
                <h3 className="text-lg font-medium">{it.title}</h3>
                <p className="text-sm leading-relaxed text-steel">{it.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
