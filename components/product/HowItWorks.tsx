"use client";

import type { ProductPage } from "@/lib/content";
import type { Palette } from "@/lib/mock-types";
import { MockView } from "../mocks/Mocks";
import { Stage } from "../mocks/Stage";
import HScroll from "./HScroll";
import { Eyebrow, SansH2 } from "./shared";

/* C: pinned horizontal "how it works": 312px cards, 4:3 tile mock, numbered step text. */
export default function HowItWorks({ data, palette }: { data: ProductPage["how"]; palette: Palette }) {
  return (
    <HScroll
      id="how-it-works"
      head={
        <>
          <Eyebrow className="mb-3">{data.eyebrow}</Eyebrow>
          <SansH2 className="max-w-[720px]">{data.title}</SansH2>
        </>
      }
    >
      {data.steps.map((s, i) => (
        <article key={s.title} className="w-full flex-none desk:w-[312px]">
          <Stage
            palette={palette}
            mockKey={`s${i}`}
            play="view"
            variant="tile"
            base={400}
            className="aspect-[4/3] rounded-3xl"
          >
            <MockView spec={s.mock} />
          </Stage>
          <p className="mt-5 text-base leading-[1.5] text-steel">
            <b className="font-medium text-ink">
              {String(i + 1).padStart(2, "0")} — {s.title}
            </b>{" "}
            {s.body}
          </p>
        </article>
      ))}
    </HScroll>
  );
}
