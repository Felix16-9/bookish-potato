"use client";

import { useRef, useState } from "react";
import type { Step } from "@/lib/projects";
import { Reveal, useWheelSlides } from "../ui";

export default function Steps({
  steps,
  title,
  panel,
}: {
  steps: Step[];
  title: string;
  /** Background wash. Omit to keep the default linen panel. */
  panel?: string;
}) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useWheelSlides(ref, active, steps.length, setActive);

  return (
    <section id="how-it-works" className="scroll-mt-20 px-3 sm:px-6">
      <div className={`rounded-panel px-6 py-24 lg:px-12 ${panel ? "" : "bg-linen"}`} style={panel ? { background: panel } : undefined}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="display mt-4 text-4xl leading-[1.05] text-ink sm:text-[56px]">{title}</h2>
        </Reveal>

        <div
          ref={ref}
          className={`mx-auto mt-14 grid max-w-[1240px] gap-3 ${
            steps.length === 6 ? "md:grid-cols-3 xl:grid-cols-6" : "md:grid-cols-5"
          }`}
        >
          {steps.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <button
                key={s.title}
                onClick={() => setActive(i)}
                className={`relative flex min-h-[230px] flex-col overflow-hidden rounded-3xl p-6 text-left transition-all duration-500 ${
                  on ? "-translate-y-1 bg-midnight text-white shadow-float" : "bg-white text-ink hover:shadow-card"
                }`}
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-black/5">
                  {on && <span className="block h-full w-full bg-[#3D8BFF]" />}
                  {done && <span className="block h-full w-full bg-[#3D8BFF]/40" />}
                </span>
                <span className={`font-mono text-sm font-bold ${on ? "text-[#8FB8FF]" : "text-ink-faint"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display mt-6 text-2xl">{s.title}</span>
                <span className={`mt-3 text-sm leading-relaxed ${on ? "text-white/80" : "text-ink-muted"}`}>{s.body}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
