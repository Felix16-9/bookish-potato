"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { ProjectSlug } from "@/lib/projects";
import ProjectIcon from "../ProjectIcon";
import { Reveal } from "../ui";
import { useProjects } from "./Switcher";

export default function FAQ({ only }: { only?: ProjectSlug }) {
  const { list, project, index, setIndex } = useProjects(only);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-[880px] px-6">
        <Reveal className="text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="display mt-4 text-4xl leading-[1.05] text-ink sm:text-[56px]">Frequently asked questions</h2>
        </Reveal>

        {list.length > 1 && (
          <div className="mt-10 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl bg-linen p-1.5" role="tablist">
              {list.map((p, i) => (
                <button
                  key={p.slug}
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => {
                    setOpen(0);
                    setIndex(i);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    i === index ? "bg-white text-ink shadow-card" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <ProjectIcon slug={p.slug} className="h-4 w-4" />
                  {p.short}
                </button>
              ))}
            </div>
          </div>
        )}

        <div key={project.slug} className="mt-12 border-t border-ink/10" style={{ animation: "fade-in 0.4s ease" }}>
          {project.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-ink/10">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-lg font-semibold text-ink sm:text-xl">{f.q}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen ? "bg-midnight text-white" : "bg-linen text-ink"
                      }`}
                    >
                      <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden pr-14 text-[17px] leading-relaxed text-ink-muted">
                    <span className="block pb-7">{f.a}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
