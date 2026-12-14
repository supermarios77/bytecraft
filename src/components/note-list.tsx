import Link from "next/link";
import type { Note } from "@/lib/content";

export function NoteList({ notes }: { notes: Note[] }) {
  return (
    <>
      {notes.some((n) => n.draft) && <p className="mb-6 text-muted">These are samples. They stay off the live site.</p>}
      <ul>
        {notes.map((note) => {
          const Row = note.body ? Link : "div";
          return (
            <li key={note.slug} className="border-t border-current/15">
              <Row
                href={`/notes/${note.slug}`}
                className="group flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between md:gap-10"
              >
                <span className="text-2xl font-black tracking-[-.02em] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3 md:text-[44px]">
                  {note.title}
                </span>
                <span className="text-muted md:max-w-[360px] md:text-right">{note.summary}</span>
              </Row>
            </li>
          );
        })}
      </ul>
    </>
  );
}
