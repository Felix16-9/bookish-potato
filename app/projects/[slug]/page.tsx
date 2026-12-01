import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectIcon, { ACCENT } from "@/components/ProjectIcon";
import Showcase from "@/components/home/Showcase";
import GetStarted from "@/components/home/GetStarted";
import FAQ from "@/components/sections/FAQ";
import { PriorityBadge } from "@/components/sections/Switcher";
import Steps from "@/components/project/Steps";
import { GradientBackdrop, Reveal } from "@/components/ui";
import { PROJECTS, SITE, getProject } from "@/lib/projects";
import { SHOWCASES } from "@/lib/home";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return { title: `${p.name} | ${SITE.name}`, description: p.oneLiner };
}

const STATUS_TONE: Record<string, string> = {
  Prototype: "bg-amber-100 text-amber-800",
  "Test site": "bg-sky-100 text-sky-800",
  Planned: "bg-linen-dark text-ink-muted",
  "Launch wedge": "bg-emerald-100 text-emerald-800",
  Now: "bg-emerald-100 text-emerald-800",
  Next: "bg-sky-100 text-sky-800",
  Later: "bg-linen-dark text-ink-muted",
};

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const showcase = SHOWCASES.find((s) => s.id === project.slug);
  const others = PROJECTS.filter((p) => p.slug !== project.slug);
  const triplet = [
    { label: "Why", body: project.why },
    { label: "What", body: project.what },
    { label: "How", body: project.how },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* hero */}
        <section className="px-3 pt-1 sm:px-6">
          <div className="relative overflow-hidden rounded-panel px-6 pb-12 pt-20 sm:pt-24">
            <GradientBackdrop />
            <div className="relative mx-auto max-w-4xl text-center text-white" style={{ animation: "fade-up 0.9s cubic-bezier(0.2,0.7,0.2,1) both" }}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold ring-1 ring-inset ring-white/30 backdrop-blur">
                <ProjectIcon slug={project.slug} className="h-4 w-4" />
                {project.name} · {project.category}
              </span>
              <h1 className="display mt-6 text-[42px] leading-[1.03] sm:text-[60px] lg:text-[72px]">{project.headline}</h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">{project.oneLiner}</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <a href="#how-it-works" className="btn-white">See how it works</a>
                <a href="#faq" className="btn-white">Read the FAQ</a>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {project.audiences.map((x) => (
                  <span key={x} className="rounded-full bg-white/15 px-3.5 py-1 text-sm text-white ring-1 ring-inset ring-white/25">
                    {x}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="relative mx-auto mt-14 max-w-[1100px] rounded-[28px] bg-magnolia p-6 shadow-float sm:p-10"
              style={{ animation: "fade-up 1s 250ms cubic-bezier(0.2,0.7,0.2,1) both" }}
            >
              <div className="grid gap-8 md:grid-cols-3">
                {triplet.map((t, i) => (
                  <div key={t.label}>
                    <span className="font-mono text-sm font-bold text-ink-faint">0{i + 1}</span>
                    <p className="display mt-2 text-3xl text-ink">{t.label}</p>
                    <p className="mt-3 leading-relaxed text-ink-muted">{t.body}</p>
                  </div>
                ))}
              </div>
              {project.quote && (
                <p className="mt-8 border-t border-ink/10 pt-6 font-serif text-xl font-semibold text-ink sm:text-2xl">
                  “{project.quote}”
                </p>
              )}
            </div>
          </div>
        </section>

        {showcase && <Showcase s={{ ...showcase, variant: "scroll", reverse: false }} />}

        <Steps steps={project.steps} title={`${project.short}, step by step`} />

        {/* capabilities */}
        <section id="capabilities" className="scroll-mt-20 py-24">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Capabilities</p>
              <h2 className="display mt-4 text-4xl leading-[1.05] text-ink sm:text-[56px]">{project.featureHeading}</h2>
              <p className="mt-5 text-lg text-ink-muted">Each lane is ranked by priority, with a one-line reason it matters now.</p>
            </Reveal>
            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 90}>
                  <div className="group h-full rounded-3xl bg-linen p-7 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-elevated">
                    <div className="flex items-center justify-between">
                      <CheckCircle2 className={`h-7 w-7 ${ACCENT[project.slug].text}`} strokeWidth={1.6} />
                      <PriorityBadge priority={f.priority} />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold leading-snug text-ink">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.why}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* moat */}
        <section className="px-3 sm:px-6">
          <div className="rounded-panel bg-midnight px-6 py-24 text-white lg:px-12">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="eyebrow text-[#8FB8FF]">Differentiation</p>
              <h2 className="display mt-4 text-4xl leading-[1.05] sm:text-[56px]">What makes it defensible</h2>
            </Reveal>
            <div className="mx-auto mt-14 grid max-w-[1140px] gap-4 md:grid-cols-2">
              {project.moat.map((m, i) => (
                <Reveal key={m} delay={i * 90}>
                  <div className="flex h-full gap-4 rounded-3xl bg-white/5 p-7 ring-1 ring-inset ring-white/10 transition hover:bg-white/10">
                    <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#8FB8FF]" />
                    <p className="leading-relaxed text-white/85">{m}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* roadmap */}
        <section id="roadmap" className="scroll-mt-20 py-24">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Roadmap</p>
              <h2 className="display mt-4 text-4xl leading-[1.05] text-ink sm:text-[56px]">{project.roadmapHeading}</h2>
            </Reveal>
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.roadmap.map((r, i) => (
                <Reveal key={r.title} delay={(i % 3) * 90}>
                  <div className="h-full rounded-3xl border border-ink/10 bg-white p-6">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${STATUS_TONE[r.status] ?? "bg-linen-dark text-ink-muted"}`}>
                      {r.status}
                    </span>
                    <p className="mt-4 text-lg font-semibold text-ink">{r.title}</p>
                    {r.body && <p className="mt-2 text-sm leading-relaxed text-ink-muted">{r.body}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-magnolia">
          <FAQ only={project.slug} />
        </div>

        {/* other platforms */}
        <section className="pb-8">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
            <p className="eyebrow text-center text-ink-faint">Explore the other platforms</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/projects/${o.slug}`}
                  className="group flex gap-5 rounded-3xl bg-linen p-7 transition hover:bg-linen-dark"
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${ACCENT[o.slug].soft}`}>
                    <ProjectIcon slug={o.slug} className={`h-6 w-6 ${ACCENT[o.slug].text}`} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg font-semibold text-ink">{o.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{o.oneLiner}</span>
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white transition group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <GetStarted
          heading={project.positioning}
          body={`Interested in ${project.short}? Let's talk pilots, partnerships, or investment.`}
        />
      </main>
      <Footer />
    </>
  );
}
