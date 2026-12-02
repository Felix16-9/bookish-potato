import type { AssetKey } from "./assets";

/* Data shapes for the HTML mock-UI cards. The words live in lib/content.ts;
   the layouts live in components/mocks/Mocks.tsx. */

export type Tone = "blue" | "violet" | "teal" | "amber" | "rose" | "green" | "gray";
export type Palette = "companion" | "sentrivax" | "shoreline";

export type MockSpec =
  | {
      type: "assignments";
      title: string;
      subtitle: string;
      badge?: string;
      rows: { time: string; task: string; who: string; avatar: AssetKey; tone: Tone; highlight?: boolean }[];
    }
  | {
      type: "carePlan";
      resident: string;
      room: string;
      avatar: AssetKey;
      label: string;
      items: { label: string; time: string; done?: boolean }[];
      alert: string;
    }
  | { type: "trend"; title: string; metric: string; caption: string; points: number[]; flag: string; flagTone: Tone }
  | {
      type: "chat";
      title: string;
      messages: { from: string; avatar: AssetKey; text: string; mine?: boolean }[];
    }
  | { type: "sources"; title: string; rows: { icon: AssetKey; label: string; on: boolean }[] }
  | {
      type: "match";
      label: string;
      person: string;
      role: string;
      avatar: AssetKey;
      skills: string[];
      bars: { label: string; value: number }[];
    }
  | { type: "route"; alert: string; detail: string; icon: AssetKey; rule: string; person: string; role: string; avatar: AssetKey }
  | {
      type: "message";
      from: string;
      to: string;
      subject: string;
      body: string;
      chips: string[];
      button: string;
    }
  | {
      type: "table";
      title: string;
      columns: [string, string, string];
      rows: { cells: [string, string]; status: string; tone: Tone }[];
    }
  | { type: "stock"; title: string; chip: string; rows: { label: string; level: number; note: string }[] }
  | { type: "roles"; title: string; roles: string[]; active: number; note: string }
  | { type: "fallAlert"; title: string; place: string; sensors: string[]; timer: string; cta: string }
  | { type: "cues"; title: string; state: string; cues: { label: string; on?: boolean }[] };
