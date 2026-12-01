import Link from "next/link";
import { PROJECTS, SITE } from "@/lib/projects";
import { Logo } from "./Navbar";

const SHORT: Record<string, string[]> = {
  companion: ["Caregiver scheduling", "Care plans", "Health analytics", "Communication hub", "Family portal"],
  sentrivax: ["Silent-fall detection", "Rehab symmetry", "Mobility decline", "Clinician summaries", "Exit-Car Guard"],
  shoreline: ["Haptic cane grip", "Six-cue grammar", "Safety Arbiter", "Mobility tokens", "Event log"],
};

export default function Footer() {
  return (
    <footer className="px-3 pb-3 sm:px-6 sm:pb-6">
      <div className="rounded-panel bg-midnight px-8 pb-10 pt-20 text-magnolia sm:px-14 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <h2 className="display text-[44px] leading-[1.05] sm:text-[52px]">Make space for what matters.</h2>
            <Logo light />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {PROJECTS.map((p) => (
              <div key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="text-base font-medium hover:underline">
                  {p.short}
                </Link>
                <ul className="mt-4 space-y-2.5">
                  {SHORT[p.slug].map((f) => (
                    <li key={f}>
                      <Link
                        href={`/projects/${p.slug}#capabilities`}
                        className="text-sm text-white/70 transition hover:text-white"
                      >
                        {f}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-base font-medium">Resources</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li><Link href="/#lifecycle" className="hover:text-white">How it works</Link></li>
                <li><Link href="/#stories" className="hover:text-white">Scenarios</Link></li>
                <li><Link href="/#ecosystem" className="hover:text-white">Ecosystem</Link></li>
                <li><Link href="/#suite" className="hover:text-white">Roadmap</Link></li>
                <li><Link href="/#faq" className="hover:text-white">FAQ</Link></li>
                <li>
                  <a href={`mailto:${SITE.contactEmail}`} className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
              <p className="mt-8 text-base font-medium">Partner with us</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <a href={`mailto:${SITE.contactEmail}?subject=Pilot%20partnership`} className="inline-flex items-center gap-2 hover:text-white">
                    Pilot sites
                    <span className="rounded bg-lake px-1.5 py-0.5 text-[10px] font-medium text-white">Open</span>
                  </a>
                </li>
                <li><a href={`mailto:${SITE.contactEmail}?subject=Investment`} className="hover:text-white">Investors</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>Enterprise-capable architecture, narrow-MVP execution.</p>
          <p>© {new Date().getFullYear()} {SITE.name}</p>
        </div>
      </div>
    </footer>
  );
}
