import type { Metadata } from "next";
import { ObjectCanvas } from "@/components/stage/object-canvas";
import { shade, THEMES, TYPE, wash } from "@/components/stage/themes";
import { gutter, inner, textLink, title } from "@/components/styles";
import { getSideQuests } from "@/lib/content";

const description = "Experiments, hackathon entries and other things we were not supposed to be doing.";
export const metadata: Metadata = { title: "Side quests", description };

const STATUS = { growing: "Still going", submitted: "Handed in", binned: "Dead end" };
const KIND = { experiment: "Experiment", hackathon: "Hackathon" };

export default function SideQuests() {
  const quests = getSideQuests();

  return (
    <>
      <div className={`${gutter} pt-28 pb-10 md:pt-36 md:pb-14`}>
        <div className={`${inner} flex flex-col gap-6 md:flex-row md:items-end md:justify-between`}>
          <h1 className={title}>Side quests.</h1>
          <p className="max-w-[360px] text-lg md:pb-3 md:text-xl">{description}</p>
        </div>
        {quests.some((q) => q.draft) && <p className={`${inner} mt-6 font-black`}>These are made-up samples. They stay off the live site.</p>}
        {quests.length === 0 && <p className={`${inner} mt-10`}>No quests yet.</p>}
      </div>

      {/* One quest owns the screen at a time; the next slides over it. */}
      <ul>
        {quests.map((q) => {
          const binned = q.status === "binned";
          return (
            <li
              key={q.slug}
              className={`${shade} relative flex min-h-[100svh] flex-col justify-end overflow-hidden rounded-t-[36px] shadow-[0_-24px_40px_-16px_rgba(0,0,0,.7)] md:rounded-t-[56px] [@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-0`}
              style={{ ...wash(THEMES[binned ? "none" : (q.model ?? "none")]), color: TYPE }}
            >
              <h2
                className={`absolute inset-x-0 top-[13%] px-3 text-center text-[17cqw] font-black leading-[.95] tracking-[-.04em] md:text-[length:var(--size)] md:whitespace-nowrap ${binned ? "line-through decoration-[.08em]" : ""}`}
                style={{ "--size": `min(${Math.round(170 / q.name.length)}cqw, 30svh)` } as React.CSSProperties}
              >
                {q.name}
              </h2>
              <ObjectCanvas model={q.model} className={`absolute inset-x-0 top-[24%] h-[42%] w-full md:top-[22%] md:h-[58%] ${binned ? "grayscale" : ""}`} />
              <div className={`${gutter} pointer-events-none relative pb-8 md:pb-12`}>
                <div className={`${inner} pointer-events-auto flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10`}>
                  <p className="max-w-[560px] text-lg md:text-2xl">{q.summary}</p>
                  <div className="md:text-right">
                    <p className="text-2xl font-black md:text-3xl">{STATUS[q.status]}</p>
                    <p className="mt-1">{q.event ? `${KIND[q.kind]}: ${q.event}` : KIND[q.kind]}</p>
                    {q.repo && (
                      <a href={q.repo} aria-label={`Code for ${q.name}`} className={textLink}>
                        See the code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
