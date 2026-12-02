import Link from "next/link";
import { CHROME } from "@/lib/content";
import { SITE } from "@/lib/projects";
import { Logo } from "./Navbar";

const F = CHROME.footer;

export default function Footer() {
  return (
    <footer className="mx-2.5 mb-2.5 desk:mx-5 desk:mb-5">
      <div className="rounded-[32px] bg-midnight px-8 pb-10 pt-20 text-magnolia desk:rounded-[48px] desk:px-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <h2 className="display text-[44px] leading-[1.05] desk:text-[52px]">{F.tagline}</h2>
            <Logo light />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {F.columns.map((c) => (
              <div key={c.title}>
                <Link href={c.href} className="text-base font-medium hover:underline">
                  {c.title}
                </Link>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((f) => (
                    <li key={f}>
                      <Link href={c.href} className="text-sm text-white/70 transition-colors hover:text-white">
                        {f}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-base font-medium">{F.resources.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                {F.resources.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-base font-medium">{F.partner.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                {F.partner.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                      {l.label}
                      {"chip" in l && l.chip && (
                        <span className="rounded bg-lake px-1.5 py-0.5 text-[10px] font-medium text-white">{l.chip}</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>{F.legal}</p>
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
