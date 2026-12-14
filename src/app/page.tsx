import Link from "next/link";
import { NewsletterCta } from "@/components/newsletter-cta";
import { NoteList } from "@/components/note-list";
import { ProjectRows, Shelved } from "@/components/project-list";
import { Shell } from "@/components/shell";
import { Stage, type StageItem } from "@/components/stage/stage";
import { PAGE } from "@/components/stage/themes";
import { heading, inner, textLink } from "@/components/styles";
import { getNotes, getProjects } from "@/lib/content";

const section = "px-5 py-20 md:px-12 md:py-32";

// In order. Each one is a file folder that stacks on the last as you scroll.
const STEPS = [
  { tab: "The itch", title: "Get annoyed.", text: "Something takes too long, or does not exist. That is usually the whole brief.", colour: "#ff4d3d" },
  { tab: "The build", title: "Build it small.", text: "The least that could work. Then comes the hard part: not adding to it.", colour: "#ff8c1a" },
  { tab: "The release", title: "Let it out.", text: "Before it feels ready, because it never will.", colour: "#ffd21f" },
  { tab: "The verdict", title: "Keep it or shelve it.", text: "If it earns its place, it stays. If not, we write down why.", colour: "#2fd167" },
];

const STATEMENT = "Small lab. Stubborn software. A bit of machine learning, where it earns its place.";

export default function Home() {
  const projects = getProjects();
  const current: StageItem[] = projects
    .filter((p) => p.status !== "archive")
    .sort((a, b) => a.status.localeCompare(b.status)) // building before shipped, then by id
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      status: p.status,
      line: p.line ?? p.summary,
      model: p.model,
      href: `/lab/${p.slug}`,
      action: !p.body ? "Have a look" : p.status === "building" ? "See how it’s going" : "Read the story",
    }));
  const notes = getNotes().slice(0, 3); // empty in production until a real note exists

  return (
    <Shell>
        <h1 className="sr-only">bytecraft, a small software and machine learning lab</h1>
        <Stage items={current} />

        <section aria-labelledby="what" className="px-5 py-28 md:px-12 md:py-48">
          <div className={inner}>
            <h2 id="what" aria-label={STATEMENT} className="text-[clamp(40px,7.4cqw,104px)] font-black leading-[1.02] tracking-[-.04em]">
              {STATEMENT.split(" ").map((word, i) => (
                // The words light up as you reach them, where the browser can do that.
                <span key={i} aria-hidden="true" className="reveal-word" style={{ animationRange: `cover ${14 + i * 2}% cover ${26 + i * 2}%` }}>
                  {word}{" "}
                </span>
              ))}
            </h2>
            <p className="mt-10 max-w-[520px] text-lg leading-relaxed md:ml-auto md:text-2xl" style={{ color: PAGE.muted }}>
              We build apps and AI tools, ship the ones that survive, and say what went wrong with the rest.
            </p>
          </div>
        </section>

        <section aria-labelledby="projects" className="px-5 pb-28 md:px-12 md:pb-48">
          <div className={inner}>
            <h2 id="projects" className={`${heading} mb-10 md:mb-16`}>
              On the desk.
            </h2>
            <ProjectRows projects={projects} />

            <h2 className={`${heading} mt-28 mb-10 md:mt-40`}>Shelved.</h2>
            <Shelved projects={projects} />
            <Link href="/lab" className={`${textLink} mt-12`}>
              Everything, with details
            </Link>
          </div>
        </section>

        <section aria-labelledby="how" className="px-3 pb-24 md:px-6 md:pb-40">
          <h2 id="how" className={`${heading} mx-auto mb-12 max-w-[1120px] px-2 md:mb-16`}>
            From itch to shelf.
          </h2>
          <ol className="mx-auto max-w-[1320px]">
            {STEPS.map((step, i) => (
              // The tabs are staggered, so every filed folder stays readable in the stack.
              <li key={step.title} className="sticky mb-6 pt-11 last:mb-0 md:pt-14" style={{ top: `${80 + i * 12}px` }}>
                {/* A sheet of paper poking out of the folder. */}
                <span aria-hidden="true" className="absolute inset-x-5 top-8 h-10 -rotate-[.6deg] rounded-t-xl md:inset-x-12 md:top-10" style={{ background: PAGE.ink }} />
                <span
                  aria-hidden="true"
                  className="absolute top-0 flex h-[45px] w-[26%] items-center justify-center text-[13px] font-black whitespace-nowrap [clip-path:polygon(0_100%,5%_22%,7%_8%,11%_0,89%_0,93%_8%,95%_22%,100%_100%)] md:h-[57px] md:text-lg"
                  style={{ left: `${i * (74 / 3)}%`, background: step.colour, color: PAGE.paper }}
                >
                  {step.tab}
                </span>
                <div
                  className={`relative flex min-h-[52svh] flex-col justify-between gap-10 rounded-[24px] p-7 shadow-[0_-18px_40px_-20px_rgba(0,0,0,.65)] md:min-h-[60svh] md:rounded-[32px] md:p-14 ${i === 0 ? "rounded-tl-none md:rounded-tl-none" : ""} ${i === STEPS.length - 1 ? "rounded-tr-none md:rounded-tr-none" : ""}`}
                  style={{ background: step.colour, color: PAGE.paper }}
                >
                  <h3 className="max-w-[900px] text-[clamp(48px,9cqw,132px)] font-black leading-[.95] tracking-[-.04em] text-balance">{step.title}</h3>
                  <p className="max-w-[520px] text-xl leading-snug md:self-end md:text-[28px]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {notes.length > 0 && (
          <section aria-labelledby="notes" className={section}>
            <div className={inner}>
              <h2 id="notes" className={heading}>
                Notes from the wreckage.
              </h2>
              <div className="mt-10 md:mt-16">
                <NoteList notes={notes} />
              </div>
              <Link href="/notes" className={`${textLink} mt-8`}>
                Read all the notes
              </Link>
            </div>
          </section>
        )}

        <NewsletterCta />
    </Shell>
  );
}
