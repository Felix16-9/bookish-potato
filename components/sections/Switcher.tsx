"use client";

import { useState } from "react";
import { PROJECTS, type Project, type ProjectSlug } from "@/lib/projects";

export function useProjects(only?: ProjectSlug) {
  const list = only ? PROJECTS.filter((p) => p.slug === only) : PROJECTS;
  const [index, setIndex] = useState(0);
  return { list, project: list[index] as Project, index, setIndex };
}

export function PriorityBadge({ priority }: { priority: string }) {
  const tone =
    priority === "High" || priority === "MUST"
      ? "bg-lime text-[#3f491b]"
      : priority === "Good"
        ? "bg-[#d5e8fe] text-cobalt"
        : "bg-[#071a310d] text-[#3d464e]";
  return (
    <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${tone}`}>
      {priority === "Lower" ? "Later" : priority}
    </span>
  );
}
