"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Layers, Menu, X } from "lucide-react";
import { PROJECTS, SITE } from "@/lib/projects";
import ProjectIcon, { ACCENT } from "./ProjectIcon";

type MenuId = "platforms" | "solutions" | "resources";

const SOLUTIONS = [
  { label: "Senior living operators", body: "Coordinate staff, residents, and families.", href: "/projects/companion" },
  { label: "Families & home care", body: "Stay in the loop without the paperwork.", href: "/projects/companion" },
  { label: "Clinicians & rehab teams", body: "Remote summaries and gait symmetry.", href: "/projects/sentrivax" },
  { label: "Older adults at risk of falls", body: "Silent-fall and lie-time detection.", href: "/projects/sentrivax" },
  { label: "Blind & low-vision users", body: "A haptic shoreline where edges disappear.", href: "/projects/shoreline" },
  { label: "O&M specialists", body: "A learnable six-cue haptic grammar.", href: "/projects/shoreline" },
];

const RESOURCES = [
  { label: "How it works", body: "Detect, verify, coordinate, follow up.", href: "/#lifecycle" },
  { label: "Scenarios", body: "Real situations each platform is built for.", href: "/#stories" },
  { label: "Ecosystem", body: "Sensors, phones, and care workflows.", href: "/#ecosystem" },
  { label: "FAQ", body: "Answers for caregivers, users, and investors.", href: "/#faq" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full ${
          light ? "bg-white text-midnight" : "bg-linear-to-br from-[#3D8BFF] to-[#1C4489] text-white"
        }`}
      >
        <Layers className="h-[18px] w-[18px]" />
      </span>
      <span className={`font-display text-[22px] font-bold tracking-[-0.03em] ${light ? "text-white" : "text-ink"}`}>
        {SITE.name}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number>();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const enter = (id: MenuId) => {
    window.clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 120);
  };

  const trigger = (id: MenuId, label: string) => (
    <button
      onMouseEnter={() => enter(id)}
      onMouseLeave={leave}
      onFocus={() => enter(id)}
      onClick={() => setOpen(open === id ? null : id)}
      aria-expanded={open === id}
      className="flex items-center gap-1 rounded-2xl px-3 py-2 text-sm font-medium text-ink transition hover:bg-linen"
    >
      {label}
      <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open === id ? "rotate-180" : ""}`} />
    </button>
  );

  return (
    <header
      className={`sticky top-0 z-50 bg-magnolia transition-shadow duration-300 ${scrolled ? "shadow-header" : ""}`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden items-center lg:flex" onMouseLeave={leave}>
            {trigger("platforms", "Platforms")}
            {trigger("solutions", "Solutions")}
            {trigger("resources", "Resources")}
            <Link href="/#suite" className="rounded-2xl px-3 py-2 text-sm font-medium text-ink transition hover:bg-linen">
              Roadmap
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="hidden rounded-2xl px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-linen md:inline-flex"
          >
            Talk to the team
          </a>
          <Link href="/#platforms" className="btn-dark hidden sm:inline-flex">
            Explore platforms
          </Link>
          <button
            className="rounded-lg p-2 text-ink lg:hidden"
            onClick={() => setMobile((m) => !m)}
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
          >
            {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* mega menu */}
      {open && (
        <div
          className="absolute inset-x-0 top-full hidden px-6 lg:block lg:px-12"
          onMouseEnter={() => enter(open)}
          onMouseLeave={leave}
        >
          <div
            key={open}
            className="mx-auto max-w-[1400px] rounded-3xl border border-gray-100 bg-white p-8 shadow-float"
            style={{ animation: "fade-up 0.25s cubic-bezier(0.2,0.7,0.2,1)" }}
          >
            {open === "platforms" && (
              <div className="grid grid-cols-3 gap-4">
                {PROJECTS.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    onClick={() => setOpen(null)}
                    className="group rounded-2xl p-5 transition hover:bg-linen"
                  >
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${ACCENT[p.slug].soft}`}>
                      <ProjectIcon slug={p.slug} className={`h-5 w-5 ${ACCENT[p.slug].text}`} />
                    </span>
                    <p className="mt-4 flex items-center gap-1.5 font-semibold text-ink">
                      {p.name}
                      <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-faint">{p.category}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.oneLiner}</p>
                  </Link>
                ))}
                <div className="col-span-3 mt-2 flex items-center justify-between rounded-2xl bg-linen px-5 py-4 text-sm">
                  <span className="text-ink-muted">
                    <span className="font-semibold text-ink">Platform suite:</span> Individual Senior Suggestions ·
                    Story Creator · Companion Circle
                  </span>
                  <Link href="/#suite" onClick={() => setOpen(null)} className="font-semibold text-ink hover:underline">
                    See what&apos;s next →
                  </Link>
                </div>
              </div>
            )}
            {open === "solutions" && (
              <div>
                <p className="eyebrow text-ink-faint">By audience</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {SOLUTIONS.map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      onClick={() => setOpen(null)}
                      className="rounded-2xl p-4 transition hover:bg-linen"
                    >
                      <p className="font-semibold text-ink">{s.label}</p>
                      <p className="mt-1 text-sm text-ink-muted">{s.body}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {open === "resources" && (
              <div className="grid grid-cols-4 gap-2">
                {RESOURCES.map((r) => (
                  <Link
                    key={r.label}
                    href={r.href}
                    onClick={() => setOpen(null)}
                    className="rounded-2xl p-4 transition hover:bg-linen"
                  >
                    <p className="font-semibold text-ink">{r.label}</p>
                    <p className="mt-1 text-sm text-ink-muted">{r.body}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* mobile */}
      {mobile && (
        <div className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-gray-100 bg-magnolia px-6 pb-8 pt-4 lg:hidden">
          <p className="eyebrow text-ink-faint">Platforms</p>
          <div className="mt-3 space-y-1">
            {PROJECTS.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                onClick={() => setMobile(false)}
                className="flex items-center gap-3 rounded-xl px-2 py-3 font-semibold text-ink hover:bg-linen"
              >
                <ProjectIcon slug={p.slug} className={`h-5 w-5 ${ACCENT[p.slug].text}`} />
                {p.name}
              </Link>
            ))}
          </div>
          <p className="eyebrow mt-6 text-ink-faint">Resources</p>
          <div className="mt-3 space-y-1">
            {[...RESOURCES, { label: "Roadmap", href: "/#suite", body: "" }].map((r) => (
              <Link
                key={r.label}
                href={r.href}
                onClick={() => setMobile(false)}
                className="block rounded-xl px-2 py-3 font-medium text-ink hover:bg-linen"
              >
                {r.label}
              </Link>
            ))}
          </div>
          <div className="mt-6 grid gap-3">
            <a href={`mailto:${SITE.contactEmail}`} className="btn-outline">
              Talk to the team
            </a>
            <Link href="/#platforms" onClick={() => setMobile(false)} className="btn-dark">
              Explore platforms
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
