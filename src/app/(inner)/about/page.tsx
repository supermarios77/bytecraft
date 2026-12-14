import type { Metadata } from "next";
import Link from "next/link";
import { PAGE } from "@/components/stage/themes";
import { gutter, pill, textLink, title } from "@/components/styles";
import { getProjects } from "@/lib/content";

const description = "A small team building apps and AI tools. How we started, what we will not do and how to hire us.";
export const metadata: Metadata = { title: "About", description };

const EMAIL = "mailto:support@bytecraft.cc?subject=Working%20together";

/** An open file folder: the tab, then one sheet of paper with the chapter on it. */
function Folder({ n, colour, heading, children }: { n: number; colour: string; heading: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`about-${n}`} className="relative mt-10 pt-11 md:mt-16 md:pt-14" style={{ color: PAGE.paper }}>
      <span
        aria-hidden="true"
        className="absolute top-0 h-[45px] w-[34%] [clip-path:polygon(0_100%,5%_22%,7%_8%,11%_0,89%_0,93%_8%,95%_22%,100%_100%)] md:h-[57px] md:w-[24%]"
        style={{ left: `${(n % 3) * 30}%`, background: colour }}
      />
      <div className="rounded-[24px] p-2 md:p-6" style={{ background: colour }}>
        <div className="grid gap-8 rounded-md rounded-tr-[40px] bg-cool px-4 py-10 md:px-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-14">
          <h2 id={`about-${n}`} className="text-[clamp(36px,5cqw,60px)] font-black leading-[1.02] tracking-[-.04em] text-balance">
            {heading}
          </h2>
          <div className="flex flex-col gap-5 text-lg leading-relaxed md:text-[22px] [&>a]:self-start [&>p]:max-w-[640px] [&>p]:text-pretty">{children}</div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const projects = getProjects();
  const shipped = projects.filter((p) => p.status === "shipped").map((p) => p.name).join(" and ");
  const shelved = projects.filter((p) => p.status === "archive").length;

  const faq = [
    { q: "Can I hire you?", a: "Yes. Send a few lines: what you are making, who it is for and where you are stuck. It does not need to be tidy." },
    { q: "Do you ever finish anything?", a: `Yes. ${shipped} are out. ${shelved} others are shelved, and we still list them.` },
    { q: "What if I don’t like what you made?", a: "Say so as soon as you see it. “This feels wrong” is enough to start from. Working out why is our job." },
    { q: "Do you vibecode?", a: "No. We did once, and the story is above." },
    { q: "Do you use AI?", a: "Yes, for the repetitive parts. We read what it writes." },
    { q: "Where do shelved projects go?", a: "Into the drawer on the Projects page. We would rather show them than pretend." },
  ];

  return (
    <div className={`${gutter} pt-28 pb-20 md:pt-36 md:pb-32`}>
      <div className="mx-auto max-w-[1120px]">
        <header>
          <h1 className={title}>About us.</h1>
          <p className="mt-8 max-w-[900px] text-pretty text-2xl font-black leading-snug tracking-[-.02em] md:text-4xl">
            We are a small team that builds apps and AI tools. We ship our own, and we build for other people.
          </p>
          <p className="mt-6 max-w-[620px] text-lg md:text-2xl">If you are thinking of hiring us, this is who you would get.</p>
        </header>

        <Folder n={0} colour="#ff4d3d" heading="We wrote software before AI did.">
          <p>We know the job without it, so we can tell when it is wrong. It is quick at the repetitive parts. Deciding what to build, and whether the result is any good, is still ours.</p>
          <p>We call ourselves a lab because anything new to us gets a small experiment before it gets a promise. Some turn into products. Others show us a bad idea while it is still cheap.</p>
          <Link href="/side-quests" className={textLink}>
            See the experiments
          </Link>
        </Folder>

        <Folder n={1} colour="#ffd21f" heading="We tried vibecoding. Once.">
          <p>When AI tools arrived, we let one write the code and did not read it. It moved fast, right up until something leaked.</p>
          <p>Then we went to fix it and found we did not understand our own code. That was our fault, not the tool’s.</p>
          <p>
            <strong className="font-black">Now nothing ships unless one of us can explain it.</strong>
          </p>
        </Folder>

        <Folder n={2} colour="#2fd167" heading="Two things we will not do.">
          <p>
            <strong className="font-black">Use your data for ourselves.</strong> What you put into our apps is there to make them work for you.
          </p>
          <p>
            <strong className="font-black">Put ads where they don’t belong.</strong> Religion should never have ads, and nothing should come between you and the thing you came to do.
          </p>
        </Folder>

        <Folder n={3} colour="#4ea8ff" heading="What you can hire us for.">
          <p>Software that works, including on the bad days a demo never shows. Design that converts, meaning people sign up, buy or come back.</p>
          <p>Bring us an app that needs building, a page people visit and leave, or an AI idea you want tested before you pay for all of it.</p>
          <p>We will say no to misplaced ads, to earning from your users’ data and to shipping code nobody has read.</p>
          <a href={EMAIL} className={`${pill} self-start bg-paper text-cool`}>
            Tell us about it
          </a>
        </Folder>

        <Folder n={4} colour="#b98cff" heading="Fair questions.">
          <div>
            {faq.map(({ q, a }) => (
              <details key={q} className="group border-t border-paper/20 last:border-b">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-black md:text-3xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="text-3xl leading-none group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[680px] pb-6">{a}</p>
              </details>
            ))}
          </div>
        </Folder>
      </div>
    </div>
  );
}
