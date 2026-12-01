import { Activity, HeartHandshake, Waves, type LucideProps } from "lucide-react";
import type { ProjectSlug } from "@/lib/projects";

const ICONS = {
  companion: HeartHandshake,
  sentrivax: Activity,
  shoreline: Waves,
} as const;

// Literal class strings so Tailwind keeps them in the build.
export const ACCENT: Record<
  ProjectSlug,
  { text: string; bg: string; soft: string; ring: string; hex: string; border: string }
> = {
  companion: {
    text: "text-lake",
    bg: "bg-lake",
    soft: "bg-rain",
    ring: "ring-sky",
    border: "border-sky",
    hex: "#4890e3",
  },
  sentrivax: {
    text: "text-plum",
    bg: "bg-lilac",
    soft: "bg-lavender",
    ring: "ring-iris",
    border: "border-iris",
    hex: "#b89ffa",
  },
  shoreline: {
    text: "text-[#0f8a83]",
    bg: "bg-jade",
    soft: "bg-seafoam",
    ring: "ring-seafoam",
    border: "border-seafoam",
    hex: "#5ddfd7",
  },
};

export default function ProjectIcon({ slug, ...props }: { slug: ProjectSlug } & LucideProps) {
  const Icon = ICONS[slug];
  return <Icon aria-hidden="true" {...props} />;
}
