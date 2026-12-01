import { SITE } from "@/lib/projects";
import { MARQUEE } from "@/lib/home";
import Icon from "../Icon";
import { LightBars, Reveal } from "../ui";

export default function GetStarted({
  heading = "From the first alert to the follow-up",
  body = "Detection, verification, coordination, and follow-up, handled across three connected platforms. Partner with us on a pilot, an investment, or an integration.",
}: {
  heading?: string;
  body?: string;
}) {
  const cards = [...MARQUEE, ...MARQUEE];
  return (
    <section className="overflow-hidden py-28">
      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <p className="eyebrow">Get started</p>
        <h2 className="display mt-5 text-[40px] leading-[1.08] text-ink sm:text-[56px]">{heading}</h2>
        <p className="mx-auto mt-5 max-w-[600px] text-lg leading-[1.4] text-ink-muted">{body}</p>
        <a href={`mailto:${SITE.contactEmail}`} className="btn-dark mt-8">
          Get in touch
        </a>
      </Reveal>

      <div className="group mt-16 flex">
        <div className="marquee flex shrink-0 items-end gap-8 pr-8">
          {cards.map((c, i) => {
            const big = (i % MARQUEE.length) % 2 === 1;
            return (
              <div
                key={i}
                aria-hidden={i >= MARQUEE.length}
                className={`relative shrink-0 overflow-hidden rounded-card bg-linear-to-br ${c.gradient} ${
                  big ? "h-[400px] w-[520px]" : "h-[360px] w-[300px]"
                }`}
              >
                <LightBars count={big ? 30 : 18} />
                {/* decorative geometry in place of photography */}
                {!big && (
                  <div className="absolute left-6 top-8 flex gap-1 opacity-80">
                    {[0, 1, 2].map((k) => (
                      <span
                        key={k}
                        className="h-12 w-8 bg-seafoam"
                        style={{ clipPath: k % 2 ? "polygon(100% 0, 0 50%, 100% 100%)" : "polygon(0 0, 100% 50%, 0 100%)" }}
                      />
                    ))}
                  </div>
                )}
                {/* status pill: icon · label · serif state, joined by notches */}
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime ring-4 ring-white">
                    <Icon name={c.icon} className="h-5 w-5 text-avocado" />
                  </span>
                  <span className="-ml-1 h-4 w-3 bg-white" />
                  <span className="whitespace-nowrap rounded-xl bg-white px-4 py-2 font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                    {c.top}
                  </span>
                  <span className="h-4 w-3 bg-white" />
                  <span className="whitespace-nowrap rounded-xl bg-white px-4 py-2 font-serif text-xl font-medium text-ink sm:text-2xl">
                    {c.bottom}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
