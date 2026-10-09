"use client";

import { useEffect, useRef, useState } from "react";

const DWELL_MS = 5000;
const RING = 188.5;

type TabId = "scheduling" | "callie" | "notetaker" | "payments";

interface Tab {
  id: TabId;
  label: string;
  badge?: string;
}

const TABS: Tab[] = [
  { id: "scheduling", label: "Scheduling" },
  { id: "callie", label: "Callie", badge: "Beta" },
  { id: "notetaker", label: "Notetaker", badge: "New" },
  { id: "payments", label: "Payments", badge: "New" },
];

const TAB_CONTENT: Record<
  TabId,
  { headline: string; body: string; visual: "calendar" | "callie" | "notetaker" | "payments" }
> = {
  scheduling: {
    headline: "Book meetings with the world's #1 scheduling tool",
    body: "Giving you complete control and total customization, Bookish is the easiest and most powerful way to find time to connect.",
    visual: "calendar",
  },
  callie: {
    headline: "Meet Callie, your AI assistant",
    body: "Instead of managing scheduling links and calendars yourself, just add callie@bookish.com to the email thread. Say what you need and let Callie take it from there.",
    visual: "callie",
  },
  notetaker: {
    headline: "Actionable recaps for every meeting",
    body: "End every call with meeting summaries and next steps, so nothing falls through the cracks. Get pre-drafted follow-up emails and instant meeting recall.",
    visual: "notetaker",
  },
  payments: {
    headline: "Flexible payment options that fit your business",
    body: "Collect payment when clients book with you, so you can get paid sooner and reduce no-shows. Offer meeting packages, invoices, and payment links.",
    visual: "payments",
  },
};

function HourglassIcon({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 2h8v3.5L12 9 8 5.5V2zM8 22h8v-3.5L12 15l-4 3.5V22z"
        stroke={active ? "#006BFF" : "#8A9BB0"}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 9h6l-1.5 3-1.5-3-1.5 3L9 9z"
        fill={active ? "#006BFF" : "none"}
        stroke={active ? "#006BFF" : "#8A9BB0"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 5.5c0 0 2 2 4 3.5 2-1.5 4-3.5 4-3.5M8 18.5c0 0 2-2 4-3.5 2 1.5 4 3.5 4 3.5"
        stroke={active ? "#006BFF" : "#8A9BB0"}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SparkleIcon({ active }: { active?: boolean }) {
  const c = active ? "#006BFF" : "#8A9BB0";
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2l1.2 4.8L18 8l-4.8 1.2L12 14l-1.2-4.8L6 8l4.8-1.2L12 2z"
        stroke={c}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M19 14l.6 2.4L22 17l-2.4.6L19 20l-.6-2.4L16 17l2.4-.6L19 14z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function LeafIcon({ active }: { active?: boolean }) {
  const c = active ? "#006BFF" : "#8A9BB0";
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 18c6-1 10-5 12-12-7 2-11 6-12 12z"
        stroke={c}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M8 16c3-4 6-7 10-9" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CardIcon({ active }: { active?: boolean }) {
  const c = active ? "#006BFF" : "#8A9BB0";
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="2.5" stroke={c} strokeWidth="1.8" />
      <path d="M3 10h18" stroke={c} strokeWidth="1.8" />
      <path d="M7 15h4" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function TabIcon({ id, active }: { id: TabId; active: boolean }) {
  switch (id) {
    case "scheduling":
      return <HourglassIcon active={active} />;
    case "callie":
      return <SparkleIcon active={active} />;
    case "notetaker":
      return <LeafIcon active={active} />;
    case "payments":
      return <CardIcon active={active} />;
  }
}

function CalendarVisual() {
  const days = Array.from({ length: 35 }, (_, i) => i + 1);
  const highlighted = new Set([1, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 20, 21, 22, 23, 24, 27, 28, 29, 30, 31]);

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">July 2026</span>
        <div className="flex gap-2 text-ink-muted">
          <span className="text-xs">‹</span>
          <span className="text-xs">›</span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-2 text-center text-xs">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="font-medium text-ink-muted">{d}</div>
        ))}
        {days.map((d) => (
          <div
            key={d}
            className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full ${
              highlighted.has(d) ? "bg-brand-light font-medium text-brand" : "text-ink-muted"
            }`}
          >
            {d <= 31 ? d : ""}
          </div>
        ))}
      </div>
    </div>
  );
}

function CallieVisual() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <p className="text-xs text-ink-muted">From: client@example.com</p>
        <p className="mt-2 text-sm text-ink">Can we find time to meet next week?</p>
      </div>
      <div className="rounded-xl border border-brand/20 bg-brand-light/50 p-4">
        <p className="text-xs font-semibold text-brand">Callie replied with times to meet</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Tue 2pm", "Wed 10am", "Thu 3pm"].map((t) => (
            <span key={t} className="rounded-md bg-white px-3 py-1.5 text-xs font-medium text-brand shadow-sm">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function NotetakerVisual() {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-sm text-left">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">Meeting Summary</p>
      <p className="mt-2 text-sm font-semibold text-ink">Product sync — Aug 29</p>
      <ul className="mt-3 space-y-2 text-sm text-ink-muted">
        <li>• Finalize booking flow UI by Friday</li>
        <li>• Add email reminders to sprint backlog</li>
        <li>• Schedule follow-up with design team</li>
      </ul>
      <div className="mt-4 rounded-lg bg-brand-light/60 px-3 py-2 text-xs font-medium text-brand">
        Follow-up email drafted ✓
      </div>
    </div>
  );
}

function PaymentsVisual() {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-sm text-left">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">Consultation — 60 min</p>
        <p className="text-lg font-bold text-ink">$150</p>
      </div>
      <div className="mt-4 rounded-lg border border-gray-200 p-3">
        <p className="text-xs text-ink-muted">Card ending in 4242</p>
        <div className="mt-2 h-2 w-full rounded-full bg-gray-100">
          <div className="h-2 w-full rounded-full bg-brand" />
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-green-600">Payment received · Deposit confirmed</p>
    </div>
  );
}

function TabVisual({ type }: { type: TabId }) {
  const content = TAB_CONTENT[type];
  return (
    <div className="mt-8 rounded-2xl bg-brand-light/40 px-6 py-8">
      {content.visual === "calendar" && <CalendarVisual />}
      {content.visual === "callie" && <CallieVisual />}
      {content.visual === "notetaker" && <NotetakerVisual />}
      {content.visual === "payments" && <PaymentsVisual />}
    </div>
  );
}

export default function FeatureTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const rowRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<(dir: 1 | -1) => void>(() => {});

  const active = TABS[activeIndex].id;
  const content = TAB_CONTENT[active];
  const activeTab = TABS[activeIndex];

  stepRef.current = (dir: 1 | -1) => {
    setDirection(dir);
    setActiveIndex((i) => (i + dir + TABS.length) % TABS.length);
  };

  const goTo = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    let acc = 0;
    let cooling = false;

    const onWheel = (e: WheelEvent) => {
      const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
      const delta = vertical ? e.deltaY : e.deltaX;
      if (delta === 0) return;

      e.preventDefault();
      if (cooling) return;

      acc += delta;
      if (Math.abs(acc) < 30) return;

      cooling = true;
      stepRef.current(acc > 0 ? 1 : -1);
      acc = 0;
      window.setTimeout(() => {
        cooling = false;
      }, 450);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="relative mx-auto mt-16 max-w-3xl">
      {/* soft glow behind card */}
      <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-brand/5 blur-2xl" />

      {/* icon tabs — scroll up/down here to move left/right */}
      <div
        ref={rowRef}
        className="relative z-10 mb-0 flex items-end justify-center gap-3"
      >
        {TABS.map((tab, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={tab.id}
              onClick={() => goTo(index)}
              aria-label={tab.label}
              aria-pressed={isActive}
              className="group relative flex flex-col items-center"
            >
              <div className="relative flex h-16 w-16 items-center justify-center">
                {isActive && (
                  <svg
                    className="pointer-events-none absolute inset-0"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r="30"
                      fill="none"
                      stroke="#E8F1FF"
                      strokeWidth="2.5"
                    />
                    <circle
                      key={activeIndex}
                      cx="32"
                      cy="32"
                      r="30"
                      fill="none"
                      stroke="#006BFF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={RING}
                      transform="rotate(-90 32 32)"
                      style={{ animation: `ring-fill ${DWELL_MS}ms linear forwards` }}
                      onAnimationEnd={(e) => {
                        if (e.animationName !== "ring-fill") return;
                        stepRef.current(1);
                      }}
                    />
                  </svg>
                )}
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-white shadow-card transition ${
                    isActive
                      ? "border-brand/20 shadow-elevated"
                      : "border-gray-100 hover:border-gray-200 hover:shadow-card"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                      isActive ? "bg-brand-light" : "bg-transparent"
                    }`}
                  >
                    <TabIcon id={tab.id} active={isActive} />
                  </div>
                </div>
              </div>
              {/* speech-bubble tail for active tab */}
              {isActive && (
                <div className="absolute -bottom-1.5 h-3 w-3 rotate-45 border-b border-r border-brand/10 bg-white" />
              )}
            </button>
          );
        })}
      </div>

      {/* content card slides in from the side of the next icon */}
      <div className="relative z-0 overflow-hidden rounded-3xl border border-gray-100 bg-white px-8 pb-8 pt-10 text-left shadow-elevated md:px-12 md:pb-10 md:pt-12">
        <div
          key={active}
          style={{
            animation: `${direction === 1 ? "enter-from-right" : "enter-from-left"} 0.35s ease`,
          }}
        >
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-light">
              <TabIcon id={active} active />
            </div>
            <span className="text-sm font-semibold text-brand">
              {activeTab.label}
              {activeTab.badge && (
                <span className="ml-1.5 rounded bg-brand-light px-1.5 py-0.5 text-[10px] font-bold uppercase text-brand">
                  {activeTab.badge}
                </span>
              )}
            </span>
          </div>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-4xl">
            {content.headline}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            {content.body}
          </p>

          <div className="mt-6 border-b border-gray-200 pb-1">
            <button className="text-sm font-semibold text-ink transition hover:text-brand">
              Learn more →
            </button>
          </div>

          <TabVisual type={active} />
        </div>
      </div>
    </div>
  );
}
