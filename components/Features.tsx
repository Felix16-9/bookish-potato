import { FEATURES, INTEGRATIONS } from "@/lib/data";
import { Calendar, Clock, Mail, Globe, Smartphone, Users } from "lucide-react";

const icons = [Calendar, Clock, Mail, Globe, Smartphone, Users];

export default function Features() {
  return (
    <>
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          {FEATURES.map((section) => (
            <div key={section.tag}>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                {section.tag}
              </p>
              <h2 className="mt-2 text-4xl font-bold text-ink">{section.title}</h2>
              <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item, i) => {
                  const Icon = icons[i];
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-gray-100 p-6 transition hover:shadow-card"
                    >
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-light">
                        <Icon className="h-5 w-5 text-brand" />
                      </div>
                      <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="integrations" className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            150+ integrations
          </p>
          <h2 className="mt-2 text-4xl font-bold text-ink">
            Connect with your favorite tools
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">
            Our extensive list of integrations makes scheduling flexible.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {INTEGRATIONS.map((name) => (
              <div
                key={name}
                className="rounded-xl border border-gray-200 bg-white px-6 py-4 text-sm font-medium text-ink shadow-sm"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-4xl font-bold text-ink">Get started for free</h2>
          <p className="mt-4 text-lg text-ink-muted">
            From the first meeting to the follow-up — all handled in one place.
          </p>
          <a href="/book/brandon/30min" className="btn-primary mt-8 inline-flex px-10 py-4 text-base">
            Create your booking page
          </a>
        </div>
      </section>
    </>
  );
}
