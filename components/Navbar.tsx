"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CHROME, PRODUCTS } from "@/lib/content";
import { Asset } from "./assets/Assets";
import { CtaButton } from "./product/shared";

type MenuId = "platforms" | "solutions" | "resources";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Asset k={CHROME.brand.logo} alt="" className="h-8 w-8" />
      <span className={`font-display text-[20px] font-bold tracking-[-0.03em] ${light ? "text-magnolia" : "text-ink"}`}>
        {CHROME.brand.name}
      </span>
    </Link>
  );
}

const NAV = CHROME.nav;

/* SPEC §3 header: magnolia bar at the top; once scrollY > 40 it becomes a white
   floating pill inset ~24px, 12px from the top, radius 16, soft shadow. */
export default function Navbar() {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [pill, setPill] = useState(false);
  const closeTimer = useRef<number>();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setPill(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, []);

  const enter = (id: MenuId) => {
    window.clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const leave = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 150);
  };

  const trigger = (id: MenuId, label: string) => (
    <button
      type="button"
      onMouseEnter={() => enter(id)}
      onMouseLeave={leave}
      onClick={() => setOpen(open === id ? null : id)}
      aria-expanded={open === id}
      aria-haspopup="true"
      className="flex items-center gap-1 rounded-2xl px-3 py-2 text-base font-medium text-ink transition-colors hover:bg-linen"
    >
      {label}
      <Asset
        k="icon:chevron-down"
        alt=""
        className={`h-4 w-4 transition-transform duration-200 ${open === id ? "rotate-180" : ""}`}
      />
    </button>
  );

  const close = () => setOpen(null);

  return (
    <>
      <header ref={navRef} className="fixed inset-x-0 top-0 z-50">
        <div
          className={`relative transition-all duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${
            pill
              ? "mx-3 mt-3 rounded-2xl bg-white shadow-header desk:mx-6"
              : "mx-0 mt-0 rounded-none bg-magnolia"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 desk:px-8">
            <div className="flex items-center gap-6">
              <Logo />
              <nav className="hidden items-center desk:flex">
                {trigger("platforms", NAV.product)}
                {trigger("solutions", NAV.solutions)}
                {trigger("resources", NAV.resources)}
                <Link
                  href={NAV.roadmap.href}
                  className="rounded-2xl px-3 py-2 text-base font-medium text-ink transition-colors hover:bg-linen"
                >
                  {NAV.roadmap.label}
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={NAV.talk.href}
                className="hidden rounded-2xl px-3 py-2 text-base font-medium text-ink transition-colors hover:bg-linen xl:inline-flex"
              >
                {NAV.talk.label}
              </a>
              <span className="hidden desk:inline-flex">
                <CtaButton size="sm" cta={{ ...NAV.secondary, style: "outline" }} />
              </span>
              <span className="hidden sm:inline-flex">
                <CtaButton size="sm" cta={{ ...NAV.primary, style: "dark" }} />
              </span>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-xl hover:bg-linen desk:hidden"
                onClick={() => setMobile((m) => !m)}
                aria-label={mobile ? "Close menu" : "Open menu"}
                aria-expanded={mobile}
              >
                <Asset k={mobile ? "icon:x" : "icon:menu"} alt="" className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* dropdowns */}
          <AnimatePresence>
            {open && (
              <motion.div
                key={open}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                className="absolute left-3 top-[calc(100%+8px)] hidden desk:block desk:left-8"
                onMouseEnter={() => enter(open)}
                onMouseLeave={leave}
              >
                <div className="rounded-3xl bg-white p-8 shadow-float">
                  {open === "platforms" && <PlatformsMenu onPick={close} />}
                  {open === "solutions" && <ListMenu items={CHROME.solutions} cols={2} onPick={close} />}
                  {open === "resources" && <ListMenu items={CHROME.resources} cols={2} onPick={close} />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* mobile sheet */}
        <AnimatePresence>
          {mobile && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-3 mt-2 max-h-[calc(100vh-96px)] overflow-y-auto rounded-3xl bg-white p-6 shadow-float desk:hidden"
            >
              <p className="eyebrow mb-3 text-steel">{CHROME.menu.productsLabel}</p>
              {PRODUCTS.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  onClick={() => setMobile(false)}
                  className="flex items-center gap-3 rounded-2xl px-2 py-2.5 hover:bg-linen"
                >
                  <Asset k={p.icon} alt="" className="h-9 w-9" />
                  <span>
                    <span className="block text-base font-medium">{p.name}</span>
                    <span className="block text-xs text-steel">{p.menuDesc}</span>
                  </span>
                </Link>
              ))}
              <p className="eyebrow mb-2 mt-6 text-steel">{CHROME.menu.exploreLabel}</p>
              {[...CHROME.menu.explore].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobile(false)}
                  className="block rounded-xl px-2 py-2.5 text-sm font-medium text-[#3d464e] hover:bg-linen"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-6 grid gap-3">
                <CtaButton cta={{ ...NAV.talk, style: "outline" }} />
                <CtaButton cta={{ ...NAV.primary, style: "dark" }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {/* spacer for the fixed header */}
      <div aria-hidden="true" className="h-16" />
    </>
  );
}

function PlatformsMenu({ onPick }: { onPick: () => void }) {
  return (
    <div className="flex gap-8">
      <div className="w-[300px]">
        <p className="eyebrow mb-3 px-3 text-steel">{CHROME.menu.productsLabel}</p>
        {PRODUCTS.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            onClick={onPick}
            className="flex items-center gap-3 rounded-3xl p-3 transition-colors hover:bg-linen"
          >
            <Asset k={p.icon} alt="" className="h-9 w-9 flex-none" />
            <span>
              <span className="flex items-center gap-2 text-base font-medium text-ink">
                {p.name}
                {p.badge && <span className="rounded-md bg-linen px-1.5 py-0.5 text-[11px] font-medium text-steel">{p.badge}</span>}
              </span>
              <span className="block text-xs text-steel">{p.menuDesc}</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="w-px bg-ash" />
      <div className="w-[200px]">
        <p className="eyebrow mb-3 px-3 text-steel">{CHROME.menu.exploreLabel}</p>
        {CHROME.menu.explore.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            onClick={onPick}
            className="block rounded-full px-3 py-2 text-sm font-medium text-[#3d464e] transition-colors hover:bg-linen"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ListMenu({
  items,
  cols,
  onPick,
}: {
  items: { label: string; body: string; href: string }[];
  cols: number;
  onPick: () => void;
}) {
  return (
    <div className="grid w-[560px] gap-1" style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` }}>
      {items.map((s) => (
        <Link key={s.label} href={s.href} onClick={onPick} className="rounded-3xl p-3 transition-colors hover:bg-linen">
          <span className="block text-base font-medium text-ink">{s.label}</span>
          <span className="mt-0.5 block text-xs leading-relaxed text-steel">{s.body}</span>
        </Link>
      ))}
    </div>
  );
}
