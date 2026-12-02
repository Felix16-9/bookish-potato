"use client";

import { useState } from "react";
import type { ProductPage } from "@/lib/content";
import { Asset } from "../assets/Assets";
import { Reveal } from "../ui";
import { SerifH2 } from "./shared";

/* F: centered, max 640. 24px plus button (#071a310d, radius 6); open row on linen. */
export default function Faq({ items, title = "Frequently asked questions" }: { items: ProductPage["faq"]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-6 py-20 desk:py-28">
      <Reveal className="mx-auto max-w-[640px]">
        <SerifH2 className="mb-10 text-center">{title}</SerifH2>
        <ul className="flex flex-col gap-1">
          {items.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q} className={`rounded-2xl transition-colors duration-200 ${on ? "bg-linen" : "hover:bg-linen/60"}`}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium"
                >
                  {f.q}
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-md bg-[#071a310d]">
                    <Asset
                      k="icon:plus"
                      className={`h-4 w-4 transition-transform duration-300 ${on ? "rotate-45" : ""}`}
                    />
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-steel">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
