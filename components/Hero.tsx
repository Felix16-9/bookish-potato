import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-light/40 to-white pb-20 pt-16">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand">
          Meeting Scheduling Software
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
          All the work around meetings,{" "}
          <span className="text-brand">handled.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted">
          From scheduling to automated follow-ups, get the busywork done with
          fewer tools and less effort.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/book/brandon/30min" className="btn-primary gap-2 px-8 py-4 text-base">
              Get started for free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button className="btn-outline px-8 py-4 text-base">
              Talk to sales
            </button>
          </div>
          <p className="text-sm text-ink-muted">
            No credit card required
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-elevated">
          <div className="border-b border-gray-100 bg-gray-50 px-4 py-3">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
            </div>
          </div>
          <div className="grid md:grid-cols-2">
            <div className="border-r border-gray-100 p-8 text-left">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand text-xl font-bold text-white">
                BN
              </div>
              <h3 className="text-lg font-semibold text-ink">Brandon Nguyen</h3>
              <p className="mt-1 text-sm text-ink-muted">30 Minute Meeting</p>
              <p className="mt-4 text-sm text-ink-muted">
                A quick chat to discuss your project or answer questions.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-ink-muted">
                <span>🕐</span> 30 min
              </div>
            </div>
            <div className="p-8 text-left">
              <p className="mb-4 text-sm font-semibold text-ink">Select a Date & Time</p>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                  <div key={d} className="py-1 font-medium text-ink-muted">{d}</div>
                ))}
                {Array.from({ length: 28 }, (_, i) => (
                  <div
                    key={i}
                    className={`rounded-full py-1 ${
                      i === 10
                        ? "bg-brand font-semibold text-white"
                        : i > 4 && i < 24 && i % 7 !== 5 && i % 7 !== 6
                        ? "cursor-pointer hover:bg-brand-light text-ink"
                        : "text-gray-300"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {["9:00am", "9:30am", "10:00am", "10:30am"].map((t) => (
                  <button
                    key={t}
                    className="rounded-md border border-brand py-2 text-sm font-medium text-brand hover:bg-brand hover:text-white"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
