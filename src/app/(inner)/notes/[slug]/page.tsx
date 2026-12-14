import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { gutter, textLink } from "@/components/styles";
import { getNotes, getProjects } from "@/lib/content";

export const dynamicParams = false;
export const viewport: Viewport = { themeColor: "#eef2fd" };

export function generateStaticParams() {
  return getNotes()
    .filter((n) => n.body)
    .map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = getNotes().find((n) => n.slug === slug);
  return { title: note?.title, description: note?.summary };
}

export default async function NotePost({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const note = getNotes().find((n) => n.slug === slug);
  if (!note?.body) notFound();
  const project = getProjects().find((p) => p.slug === note.project);
  const next = getNotes().find((n) => n.body && n.slug !== note.slug);

  return (
    <div className="notebook">
      <article className={`${gutter} relative mx-auto min-h-[100svh] max-w-[1040px] pt-28 pb-20 md:pt-36 md:pb-28 md:pl-28`}>
        <span aria-hidden="true" className="absolute inset-y-0 left-3 w-0.5 bg-[#d92d20] md:left-16" />
        <div className="max-w-[680px]">
          <h1 className="text-[clamp(40px,5.8cqw,76px)] font-black leading-[1.02] tracking-[-.04em] text-balance">{note.title}</h1>
          <p className="mt-6 text-xl md:text-3xl">
            <span className="box-decoration-clone bg-[linear-gradient(transparent_55%,#ffe14d_55%,#ffe14d_95%,transparent_95%)]">{note.summary}</span>
          </p>
          <div className="mt-12 md:mt-16">
            <Markdown>{note.body}</Markdown>
          </div>
          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-2 border-t-2 border-current/25 pt-6">
            {project?.body && (
              <Link href={`/lab/${project.slug}`} className={textLink}>
                The full {project.name} story
              </Link>
            )}
            <Link href={next ? `/notes/${next.slug}` : "/notes"} className={textLink}>
              {next ? `Next: ${next.title}` : "All notes"}
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
