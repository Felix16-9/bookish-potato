"use client";

import Link from "next/link";
import { PLATFORM_SECTION, PRODUCTS } from "@/lib/content";
import { Asset } from "../assets/Assets";
import { MockView } from "../mocks/Mocks";
import { Stage } from "../mocks/Stage";
import HScroll from "./HScroll";
import { Eyebrow, SansH2 } from "./shared";

/* G: "the platform" pinned horizontal cards, one per product. */
export default function PlatformCards({ current }: { current?: string }) {
  return (
    <HScroll
      head={
        <>
          <Eyebrow className="mb-3">{PLATFORM_SECTION.eyebrow}</Eyebrow>
          <SansH2 className="max-w-[720px]">{PLATFORM_SECTION.title}</SansH2>
        </>
      }
    >
      {PRODUCTS.map((p, i) => (
        <Link
          key={p.slug}
          href={`/projects/${p.slug}`}
          className="group block w-full flex-none desk:w-[400px]"
          aria-current={p.slug === current ? "page" : undefined}
        >
          <div className="mb-4 flex items-center gap-2.5 text-lg font-medium">
            <Asset k={p.icon} className="h-7 w-7" />
            {p.name}
            {p.badge && <span className="rounded-lg bg-linen px-2.5 py-0.5 text-xs font-medium">{p.badge}</span>}
          </div>
          <Stage
            palette={p.palette}
            mockKey={`p${i}`}
            play="view"
            variant="tile"
            base={420}
            className="aspect-[4/3] rounded-3xl transition-transform duration-300 group-hover:scale-[1.015]"
          >
            <MockView spec={p.card.mock} />
          </Stage>
          <p className="mt-5 text-base leading-[1.5] text-steel">
            <b className="font-medium text-ink">{p.card.lead}</b> {p.card.rest}
          </p>
        </Link>
      ))}
    </HScroll>
  );
}
