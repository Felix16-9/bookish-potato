import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FeatureTabs from "./FeatureTabs";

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

        <FeatureTabs />
      </div>
    </section>
  );
}
