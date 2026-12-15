import Link from "next/link";
import type { CSSProperties } from "react";
import { ObjectCanvas } from "@/components/stage/object-canvas";
import { THEMES, TYPE } from "@/components/stage/themes";
import type { Project } from "@/lib/content";

const STATUS = { building: "Building", shipped: "Shipped", archive: "Archived" };

/** Live projects, building first. */
export function ProjectRows({ projects }: { projects: Project[] }) {
  return (
    <ul>
      {projects
        .filter((p) => p.status !== "archive")
        .sort((a, b) => a.status.localeCompare(b.status))
        .map((p) => {
          const theme = THEMES[p.model ?? "none"];
          return (
            <li key={p.slug} className="border-t border-current/15">
              {/* Pointing at a row brings back its colour from the stage. */}
              <Link
                href={`/lab/${p.slug}`}
                className="group relative isolate -mx-4 grid grid-cols-[1fr_96px] items-center gap-x-6 rounded-[28px] px-4 py-6 transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-(image:--row) before:opacity-0 before:transition-opacity before:duration-500 hover:text-(--row-type) hover:before:opacity-100 focus-visible:text-(--row-type) focus-visible:before:opacity-100 md:grid-cols-[minmax(0,1fr)_220px_minmax(0,.9fr)] md:py-4"
                // Brightest under the big name; the small print sits on the deep end.
                style={{ "--row": `radial-gradient(ellipse 65% 160% at 18% 50%, ${theme.glow}, ${theme.field} 55%, ${theme.deep})`, "--row-type": TYPE } as CSSProperties}
              >
                <span className="text-[clamp(34px,6cqw,84px)] font-black leading-none tracking-[-.04em] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3">
                  {p.name}
                </span>
                <ObjectCanvas model={p.model} className="pointer-events-none size-24 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 md:size-[220px]" />
                <span className="col-span-2 flex flex-col gap-2 md:col-span-1">
                  <span className="text-base md:text-xl">{p.summary}</span>
                  <span className="flex items-center gap-2 text-sm font-black md:text-base">
                    <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: theme.accent }} />
                    {STATUS[p.status]}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
    </ul>
  );
}

/** Struck through, because they are. */
export function Shelved({ projects }: { projects: Project[] }) {
  return (
    <ul className="flex flex-wrap gap-x-10 gap-y-8 md:gap-x-16 md:gap-y-12">
      {projects
        .filter((p) => p.status === "archive")
        .map((p) => (
          <li key={p.slug} className="group">
            <span
              className="block text-[clamp(34px,5cqw,68px)] font-black leading-none tracking-[-.04em] line-through decoration-[3px] group-hover:no-underline"
              style={{ textDecorationColor: THEMES.lens.accent }}
            >
              {p.name}
            </span>
            <span className="mt-2 block text-muted">{p.summary}</span>
          </li>
        ))}
    </ul>
  );
}
