import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Markdown } from "@/components/markdown";
import { Poster } from "@/components/poster";
import { THEMES } from "@/components/stage/themes";
import { gutter, heading, inner, textLink, title } from "@/components/styles";
import { getProjects } from "@/lib/content";

export const dynamicParams = false;

// Everything still alive gets a page. Shelved ones only if there is a story to tell.
const pages = () => getProjects().filter((p) => p.status !== "archive" || p.body);

export function generateStaticParams() {
  return pages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lab/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjects().find((p) => p.slug === slug);
  return { title: project?.name, description: project?.intro ?? project?.summary };
}

export default async function Story({ params }: PageProps<"/lab/[slug]">) {
  const { slug } = await params;
  const projects = pages();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const sections = project.body.split(/^## /m).filter(Boolean);

  return (
    <>
      <Poster name={project.name} model={project.model}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[560px] text-lg md:text-2xl">{project.intro ?? project.line ?? project.summary}</p>
          <p className="font-black capitalize">{project.status}</p>
        </div>
        {project.facts && (
          <Link href={`/apps/${project.slug}`} className={`${textLink} mt-2`}>
            About the app
          </Link>
        )}
        {!project.body && <p className="mt-4">The long version isn’t written yet. The work is ahead of the paragraphs.</p>}
        {project.body && project.draftStory && <p className="mt-4">This story is a made-up sample. It stays off the live site.</p>}
      </Poster>

      {sections.length > 0 && <div className={`${gutter} py-12 md:py-20`}>
        <div className={inner}>
          {sections.map((section, i) => {
            const [name, ...rest] = section.split("\n");
            return (
              <section key={name} className={`grid items-start gap-6 py-14 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-24 ${i ? "border-t border-current/15" : ""}`}>
                {/* The heading stays with you while its part scrolls past. */}
                <h2 className={`${heading} first-letter:uppercase md:sticky md:top-28`}>{name}</h2>
                <Markdown>{rest.join("\n")}</Markdown>
              </section>
            );
          })}
        </div>
      </div>}

      <Link
        href={`/lab/${next.slug}`}
        className={`${gutter} block bg-raised py-16 transition-colors duration-500 hover:bg-(--row) hover:text-cool focus-visible:bg-(--row) focus-visible:text-cool md:py-24`}
        style={{ "--row": THEMES[next.model ?? "none"].deep } as CSSProperties}
      >
        <span className={`${inner} block`}>
          <span className="block">Next project</span>
          <span className={`${title} block`}>{next.name}</span>
        </span>
      </Link>
    </>
  );
}
