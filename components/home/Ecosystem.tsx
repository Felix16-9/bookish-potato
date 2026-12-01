import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SUITES, TILES } from "@/lib/home";
import Icon from "../Icon";
import { Notch, Reveal } from "../ui";

export default function Ecosystem() {
  const rows = [TILES.slice(0, 9), TILES.slice(9)];
  return (
    <section id="ecosystem" className="scroll-mt-20 py-28">
      <div className="mx-auto max-w-[1040px] px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">One connected stack</p>
          <h2 className="display mt-5 text-[40px] leading-[1.08] text-ink sm:text-[56px]">
            Connect care with the tools around it
          </h2>
          <p className="mt-5 text-lg text-ink-muted">
            Sensors, phones, and care workflows work together across all three platforms.
          </p>
          <Link href="#platforms" className="group mt-7 inline-flex items-center gap-2 font-medium text-ink">
            Explore the platforms
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-14 space-y-5">
          {rows.map((row, r) => (
            <Reveal key={r} delay={r * 120} className="flex flex-wrap justify-center gap-5">
              {row.map((t, i) => (
                <div key={t.label} className="group relative">
                  {i < row.length - 1 && <Notch className="-right-[16px] top-1/2 hidden h-[30px] w-[28px] -translate-y-1/2 bg-linen md:block" />}
                  <div className="relative z-10 flex h-[88px] w-[88px] items-center justify-center rounded-[24px] bg-linen">
                    <Icon
                      name={t.icon}
                      className={`h-10 w-10 transition duration-300 group-hover:scale-110 ${t.color}`}
                      strokeWidth={1.6}
                    />
                  </div>
                  <span className="pointer-events-none absolute -bottom-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md bg-midnight px-2 py-1 text-[11px] font-medium text-magnolia opacity-0 transition group-hover:opacity-100">
                    {t.label}
                  </span>
                </div>
              ))}
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SUITES.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <Link href={s.href} className="group block h-full rounded-card bg-linen p-7 transition hover:bg-linen-dark">
                <div className="flex items-start justify-between">
                  <Icon name={s.icon} className="h-8 w-8 text-lake" strokeWidth={1.6} />
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#071a310d] text-ink transition group-hover:bg-midnight group-hover:text-magnolia">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-medium text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{s.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
