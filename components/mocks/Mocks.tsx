"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import type { AssetKey } from "@/lib/assets";
import type { MockSpec, Tone } from "@/lib/mock-types";
import { Asset } from "../assets/Assets";
import { ITEM, usePalette } from "./Stage";

/* All mock cards are designed at a 340px-wide base and scaled by <Stage>. */

const TONE: Record<Tone, string> = {
  blue: "bg-[#d5e8fe] text-cobalt",
  violet: "bg-lavender text-plum",
  teal: "bg-seafoam text-[#0f5f5a]",
  amber: "bg-[#ffe9b8] text-[#5d3e20]",
  rose: "bg-[#fedfda] text-[#841f0e]",
  green: "bg-[#e3f2c4] text-[#3f491b]",
  gray: "bg-[#071a310d] text-[#3d464e]",
};

const CARD =
  "w-[340px] rounded-[22px] bg-white p-5 text-left text-ink shadow-[0_24px_60px_-12px_rgba(7,26,49,.28)] ring-[6px] ring-white/45";

const Row = motion.div;

function Avatar({ k, size = 24 }: { k: AssetKey; size?: number }) {
  return <Asset k={k} className="flex-none rounded-full" style={{ width: size, height: size }} />;
}

function Toggle({ on }: { on: boolean }) {
  const p = usePalette();
  return (
    <span
      className="flex h-[18px] w-8 flex-none items-center rounded-full p-0.5 transition-colors"
      style={{ background: on ? p.ink : "#d8dce0", justifyContent: on ? "flex-end" : "flex-start" }}
    >
      <span className="h-3.5 w-3.5 rounded-full bg-white shadow-sm" />
    </span>
  );
}

/* ---------------- individual mocks ---------------- */

function Assignments({ d }: { d: Extract<MockSpec, { type: "assignments" }> }) {
  const p = usePalette();
  return (
    <div className="relative">
      {d.badge && (
        <Row
          variants={ITEM}
          className="absolute -right-5 -top-4 z-10 rounded-xl px-3 py-1.5 text-xs font-medium text-midnight shadow-[0_8px_20px_rgba(7,26,49,.18)] ring-4 ring-white/50"
          style={{ background: p.accent }}
        >
          ✦ {d.badge}
        </Row>
      )}
      <div className={CARD}>
        <Row variants={ITEM} className="flex items-center justify-between">
          <p className="display text-[19px] leading-tight">{d.title}</p>
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${TONE.gray}`}>{d.subtitle}</span>
        </Row>
        <div className="mt-4 space-y-2">
          {d.rows.map((r) => (
            <Row
              key={r.time + r.task}
              variants={ITEM}
              className="flex items-center gap-3 rounded-xl border px-3 py-2.5"
              style={{ borderColor: r.highlight ? p.accent : "#e4e6e9", background: r.highlight ? p.soft : "#fff" }}
            >
              <span className="w-10 font-mono text-[11px] text-steel">{r.time}</span>
              <span className="flex-1 text-[13px] font-medium">{r.task}</span>
              <Avatar k={r.avatar} size={20} />
              <span className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${TONE[r.tone]}`}>{r.who}</span>
            </Row>
          ))}
        </div>
      </div>
    </div>
  );
}

function CarePlan({ d }: { d: Extract<MockSpec, { type: "carePlan" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="flex items-center gap-3">
        <Avatar k={d.avatar} size={40} />
        <div>
          <p className="display text-[18px] leading-tight">{d.resident}</p>
          <p className="text-[12px] text-steel">{d.room}</p>
        </div>
      </Row>
      <Row variants={ITEM} className="mt-4 text-[12px] font-medium uppercase tracking-[0.06em] text-steel">
        {d.label}
      </Row>
      <div className="mt-2 space-y-1">
        {d.items.map((it) => (
          <Row key={it.label} variants={ITEM} className="flex items-center gap-3 rounded-lg px-1 py-1.5">
            <span
              className="flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full border-[1.5px]"
              style={{ borderColor: it.done ? p.ink : "#c6ccd2", background: it.done ? p.ink : "transparent" }}
            >
              {it.done && <span className="text-[10px] leading-none text-white">✓</span>}
            </span>
            <span className={`flex-1 text-[13px] ${it.done ? "text-steel line-through" : "font-medium"}`}>{it.label}</span>
            <span className="font-mono text-[11px] text-steel">{it.time}</span>
          </Row>
        ))}
      </div>
      <Row variants={ITEM} className={`mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] font-medium ${TONE.amber}`}>
        <Asset k="icon:bell" className="h-3.5 w-3.5" />
        {d.alert}
      </Row>
    </div>
  );
}

function Trend({ d }: { d: Extract<MockSpec, { type: "trend" }> }) {
  const p = usePalette();
  const W = 300, H = 96, pad = 6;
  const min = Math.min(...d.points), max = Math.max(...d.points);
  const xy = d.points.map((v, i) => [
    pad + (i * (W - pad * 2)) / (d.points.length - 1),
    pad + (1 - (v - min) / (max - min || 1)) * (H - pad * 2),
  ]);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W - pad} ${H} L${pad} ${H} Z`;
  const [lx, ly] = xy[xy.length - 1];
  const gid = useId().replace(/:/g, "");
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="text-[12px] font-medium text-steel">
        {d.title}
      </Row>
      <Row variants={ITEM} className="mt-1 flex items-baseline gap-2">
        <span className="display text-[30px] leading-none">{d.metric}</span>
        <span className="text-[12px] text-steel">{d.caption}</span>
      </Row>
      <Row variants={ITEM} className="relative mt-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-visible">
          <defs>
            <linearGradient id={`fill-${gid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={p.accent} stopOpacity=".35" />
              <stop offset="1" stopColor={p.accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#071a31" strokeOpacity=".06" />
          ))}
          <motion.path
            d={area}
            fill={`url(#fill-${gid})`}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, delay: 0.6 } } }}
          />
          <motion.path
            d={line}
            fill="none"
            stroke={p.ink}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.1, ease: "easeOut" } } }}
          />
          <circle cx={lx} cy={ly} r="9" fill={p.ink} opacity=".18" className="origin-center" style={{ animation: "pulse-dot 1.8s ease-out infinite", transformOrigin: `${lx}px ${ly}px` }} />
          <circle cx={lx} cy={ly} r="4" fill={p.ink} stroke="#fff" strokeWidth="2" />
        </svg>
      </Row>
      <Row variants={ITEM} className={`mt-3 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] font-medium ${TONE[d.flagTone]}`}>
        <Asset k="icon:trending-up" className="h-3.5 w-3.5" />
        {d.flag}
      </Row>
    </div>
  );
}

function Chat({ d }: { d: Extract<MockSpec, { type: "chat" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="flex items-center justify-between border-b border-ash pb-3">
        <p className="text-[14px] font-medium">{d.title}</p>
        <span className="flex items-center gap-1 text-[11px] text-steel">
          <Asset k="icon:video" className="h-3.5 w-3.5" /> Video
        </span>
      </Row>
      <div className="mt-3 space-y-2.5">
        {d.messages.map((m) => (
          <Row key={m.text} variants={ITEM} className={`flex items-end gap-2 ${m.mine ? "flex-row-reverse" : ""}`}>
            <Avatar k={m.avatar} size={22} />
            <div className={`max-w-[230px] ${m.mine ? "text-right" : ""}`}>
              <p className="mb-0.5 text-[10px] text-steel">{m.from}</p>
              <p
                className={`inline-block rounded-2xl px-3 py-2 text-left text-[12.5px] leading-snug ${m.mine ? "rounded-br-md" : "rounded-bl-md bg-linen"}`}
                style={m.mine ? { background: p.soft } : undefined}
              >
                {m.text}
              </p>
            </div>
          </Row>
        ))}
        <Row variants={ITEM} className="flex items-center gap-1 pl-8">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-steel/50"
              style={{ animation: `typing 1.2s ${i * 0.15}s ease-in-out infinite` }}
            />
          ))}
        </Row>
      </div>
    </div>
  );
}

function Sources({ d }: { d: Extract<MockSpec, { type: "sources" }> }) {
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="display text-[20px]">
        {d.title}
      </Row>
      <div className="mt-3 space-y-1">
        {d.rows.map((r) => (
          <Row key={r.label} variants={ITEM} className="flex items-center gap-3 py-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-linen">
              <Asset k={r.icon} className="h-4 w-4" />
            </span>
            <span className="flex-1 text-[14px] font-medium">{r.label}</span>
            <Toggle on={r.on} />
          </Row>
        ))}
      </div>
    </div>
  );
}

function Match({ d }: { d: Extract<MockSpec, { type: "match" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="text-[11px] font-medium uppercase tracking-[0.06em] text-steel">
        {d.label}
      </Row>
      <Row variants={ITEM} className="mt-3 flex items-center gap-3">
        <Avatar k={d.avatar} size={40} />
        <div>
          <p className="display text-[18px] leading-tight">{d.person}</p>
          <p className="text-[12px] text-steel">{d.role}</p>
        </div>
      </Row>
      <Row variants={ITEM} className="mt-3 flex flex-wrap gap-1.5">
        {d.skills.map((s) => (
          <span key={s} className="rounded-md px-2 py-0.5 text-[11px] font-medium" style={{ background: p.soft, color: p.ink }}>
            {s}
          </span>
        ))}
      </Row>
      <div className="mt-4 space-y-2.5">
        {d.bars.map((b) => (
          <Row key={b.label} variants={ITEM}>
            <div className="mb-1 flex justify-between text-[11px]">
              <span className="text-steel">{b.label}</span>
              <span className="font-mono font-medium">{Math.round(b.value * 100)}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#071a310f]">
              <motion.div
                className="h-full origin-left rounded-full"
                style={{ width: `${b.value * 100}%`, background: p.ink }}
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } } }}
              />
            </div>
          </Row>
        ))}
      </div>
    </div>
  );
}

function Route({ d }: { d: Extract<MockSpec, { type: "route" }> }) {
  const Line = () => <Row variants={ITEM} className="mx-auto h-5 w-[2px] bg-midnight/70" />;
  return (
    <div className="flex w-[340px] flex-col items-center">
      <Row variants={ITEM} className={`${CARD} w-[300px]! p-4!`}>
        <div className="flex items-center gap-3">
          <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${TONE.rose}`}>
            <Asset k={d.icon} className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[14px] font-medium">{d.alert}</p>
            <p className="text-[12px] text-steel">{d.detail}</p>
          </div>
        </div>
      </Row>
      <Line />
      <Row variants={ITEM} className="flex items-center gap-2 rounded-xl bg-midnight px-4 py-2.5 text-[13px] font-medium text-white shadow-lg">
        <Asset k="icon:route" className="h-4 w-4 invert" />
        {d.rule}
      </Row>
      <Line />
      <Row variants={ITEM} className={`${CARD} w-[260px]! p-4!`}>
        <div className="flex items-center gap-3">
          <Avatar k={d.avatar} size={38} />
          <div>
            <p className="text-[11px] text-steel">{d.role}</p>
            <p className="display text-[18px] leading-tight">{d.person}</p>
          </div>
        </div>
      </Row>
    </div>
  );
}

function Message({ d }: { d: Extract<MockSpec, { type: "message" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="space-y-1.5 border-b border-ash pb-3 text-[12px]">
        <p className="flex items-center gap-2">
          <span className="w-9 text-steel">From</span>
          <span className="rounded-md bg-[#071a310d] px-1.5 py-0.5 font-medium">{d.from}</span>
        </p>
        <p className="flex items-center gap-2">
          <span className="w-9 text-steel">To</span>
          <span className="rounded-md px-1.5 py-0.5 font-medium" style={{ background: p.soft, color: p.ink }}>
            {d.to}
          </span>
        </p>
      </Row>
      <Row variants={ITEM} className="mt-3 text-[15px] font-medium">
        {d.subject}
      </Row>
      <Row variants={ITEM} className="mt-1 text-[12.5px] leading-relaxed text-steel">
        {d.body}
      </Row>
      <Row variants={ITEM} className="mt-3 flex flex-wrap gap-1.5">
        {d.chips.map((c) => (
          <span key={c} className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${TONE.gray}`}>
            {c}
          </span>
        ))}
      </Row>
      <Row variants={ITEM} className="mt-4 flex justify-end">
        <span className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium text-midnight" style={{ background: p.accent }}>
          <Asset k="icon:send" className="h-3.5 w-3.5" />
          {d.button}
        </span>
      </Row>
    </div>
  );
}

function Table({ d }: { d: Extract<MockSpec, { type: "table" }> }) {
  return (
    <div className={`${CARD} overflow-hidden p-0!`}>
      <Row variants={ITEM} className="px-5 pb-2 pt-4 text-[15px] font-medium">
        {d.title}
      </Row>
      <Row variants={ITEM} className="grid grid-cols-[1.6fr_.8fr_1fr] border-y border-ash bg-linen/60 px-5 py-2 text-[11px] font-medium text-steel">
        {d.columns.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </Row>
      {d.rows.map((r) => (
        <Row key={r.cells[0]} variants={ITEM} className="grid grid-cols-[1.6fr_.8fr_1fr] items-center border-b border-ash px-5 py-3 text-[12.5px] last:border-0">
          <span className="font-medium">{r.cells[0]}</span>
          <span className="text-steel">{r.cells[1]}</span>
          <span>
            <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${TONE[r.tone]}`}>{r.status}</span>
          </span>
        </Row>
      ))}
    </div>
  );
}

function Stock({ d }: { d: Extract<MockSpec, { type: "stock" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="flex items-center justify-between">
        <p className="text-[15px] font-medium">{d.title}</p>
        <span className="rounded-md px-2 py-0.5 text-[11px] font-medium" style={{ background: p.soft, color: p.ink }}>
          {d.chip}
        </span>
      </Row>
      <div className="mt-4 space-y-3.5">
        {d.rows.map((r) => {
          const low = r.level < 0.3;
          return (
            <Row key={r.label} variants={ITEM}>
              <div className="mb-1.5 flex justify-between text-[12.5px]">
                <span className="font-medium">{r.label}</span>
                <span className={low ? "font-medium text-[#841f0e]" : "text-steel"}>{r.note}</span>
              </div>
              <div className="h-2 rounded-full bg-[#071a310f]">
                <motion.div
                  className="h-full origin-left rounded-full"
                  style={{ width: `${r.level * 100}%`, background: low ? "#f8961f" : p.ink }}
                  variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } } }}
                />
              </div>
            </Row>
          );
        })}
      </div>
    </div>
  );
}

function Roles({ d }: { d: Extract<MockSpec, { type: "roles" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="flex items-center gap-2 text-[15px] font-medium">
        <Asset k="icon:lock" className="h-4 w-4" />
        {d.title}
      </Row>
      <div className="mt-4 flex flex-col items-center">
        {d.roles.map((r, i) => {
          const on = i === d.active;
          return (
            <Row key={r} variants={ITEM} className="flex flex-col items-center">
              {i > 0 && <span className="h-2.5 w-[2px] bg-ash" />}
              <span className="relative">
                <span
                  className="block rounded-xl border px-4 py-1.5 text-[13px] font-medium"
                  style={{
                    width: 150 + i * 18,
                    textAlign: "center",
                    borderColor: on ? p.ink : "#e4e6e9",
                    background: on ? p.soft : "#fff",
                    color: on ? p.ink : "#071a31",
                  }}
                >
                  {r}
                </span>
                {on && (
                  <span className="absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-midnight px-2 py-1 text-[10px] font-medium text-white">
                    {d.note}
                  </span>
                )}
              </span>
            </Row>
          );
        })}
      </div>
    </div>
  );
}

function FallAlert({ d }: { d: Extract<MockSpec, { type: "fallAlert" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inset-0 rounded-full bg-[#e5484d]" style={{ animation: "pulse-dot 1.6s ease-out infinite" }} />
          <span className="relative h-2.5 w-2.5 rounded-full bg-[#e5484d]" />
        </span>
        <p className="display text-[19px]">{d.title}</p>
        <span className="ml-auto font-mono text-[11px] text-steel">{d.place}</span>
      </Row>
      <Row variants={ITEM} className="mt-4 grid grid-cols-3 gap-2">
        {d.sensors.map((s) => (
          <span key={s} className="rounded-lg px-2 py-2 text-center text-[11px] font-medium" style={{ background: p.soft, color: p.ink }}>
            {s} ✓
          </span>
        ))}
      </Row>
      <Row variants={ITEM} className="mt-4 flex items-center justify-between rounded-xl bg-linen px-3 py-2.5">
        <span className="flex items-center gap-2 text-[12px] text-steel">
          <Asset k="icon:timer" className="h-4 w-4" /> Lie-time
        </span>
        <span className="font-mono text-[15px] font-medium">{d.timer}</span>
      </Row>
      <Row variants={ITEM} className="mt-3 rounded-lg py-2 text-center text-[13px] font-medium text-midnight" style={{ background: p.accent }}>
        {d.cta}
      </Row>
    </div>
  );
}

function Cues({ d }: { d: Extract<MockSpec, { type: "cues" }> }) {
  const p = usePalette();
  return (
    <div className={CARD}>
      <Row variants={ITEM} className="flex items-center justify-between">
        <p className="display text-[19px]">{d.title}</p>
        <span className="rounded-md bg-midnight px-2 py-0.5 font-mono text-[10px] text-white">{d.state}</span>
      </Row>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {d.cues.map((c) => (
          <Row
            key={c.label}
            variants={ITEM}
            className="relative rounded-xl border py-3 text-center text-[12.5px] font-medium"
            style={{ borderColor: c.on ? p.ink : "#e4e6e9", background: c.on ? p.soft : "#fff", color: c.on ? p.ink : "#071a31" }}
          >
            {c.on && (
              <span className="absolute inset-0 rounded-xl border-2" style={{ borderColor: p.ink, animation: "pulse-ring 1.6s ease-out infinite" }} />
            )}
            {c.label}
          </Row>
        ))}
      </div>
    </div>
  );
}

/* ---------------- dispatcher ---------------- */

export function MockView({ spec }: { spec: MockSpec }) {
  switch (spec.type) {
    case "assignments":
      return <Assignments d={spec} />;
    case "carePlan":
      return <CarePlan d={spec} />;
    case "trend":
      return <Trend d={spec} />;
    case "chat":
      return <Chat d={spec} />;
    case "sources":
      return <Sources d={spec} />;
    case "match":
      return <Match d={spec} />;
    case "route":
      return <Route d={spec} />;
    case "message":
      return <Message d={spec} />;
    case "table":
      return <Table d={spec} />;
    case "stock":
      return <Stock d={spec} />;
    case "roles":
      return <Roles d={spec} />;
    case "fallAlert":
      return <FallAlert d={spec} />;
    case "cues":
      return <Cues d={spec} />;
  }
}
