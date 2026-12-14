import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { gutter, title } from "@/components/styles";
import { getNotes, getProjects } from "@/lib/content";

const description = "Short dispatches from the lab. Mostly things that broke.";
export const metadata: Metadata = { title: "Lab Notes", description };
export const viewport: Viewport = { themeColor: "#eef2fd" };

export default function Notes() {
  const notes = getNotes();
  const projects = getProjects();

  return (
    <div className="notebook">
      <div className={`${gutter} relative mx-auto min-h-[100svh] max-w-[1040px] pt-28 pb-20 md:pt-36 md:pb-28 md:pl-28`}>
        {/* The notebook's margin. */}
        <span aria-hidden="true" className="absolute inset-y-0 left-3 w-0.5 bg-[#d92d20] md:left-16" />
        <h1 className={title}>Notes from the wreckage.</h1>
        <p className="mt-6 max-w-[480px] text-lg md:text-2xl">{description}</p>
        {notes.some((n) => n.draft) && <p className="mt-6 -rotate-1 font-black text-[#b3261e]">These are samples. They stay off the live site.</p>}

        {notes.length === 0 ? (
          <p className="mt-16 border-t-2 border-current/25 py-6">No notes published yet.</p>
        ) : (
          <ul className="mt-10 md:mt-12">
            {notes.map((note, i) => {
              const Item = note.body ? Link : "div";
              const project = projects.find((p) => p.slug === note.project);
              return (
                <li key={note.slug} className="border-t-2 border-current/25 last:border-b-2">
                  <Item href={`/notes/${note.slug}`} className="group block py-9 md:py-11">
                    <h2 className="text-[clamp(32px,5.4cqw,68px)] font-black leading-[1.08] tracking-[-.035em] text-balance">
                      {/* The newest entry gets the highlighter; the rest get it when you point. */}
                      <span className={`box-decoration-clone bg-[linear-gradient(transparent_58%,#ffe14d_58%,#ffe14d_92%,transparent_92%)] ${i ? "bg-[length:0%_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_100%]" : ""}`}>
                        {note.title}
                      </span>
                    </h2>
                    <p className="mt-4 text-xl md:text-2xl">{note.summary}</p>
                    {project && <p className="mt-3 font-black">{project.name}</p>}
                  </Item>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
