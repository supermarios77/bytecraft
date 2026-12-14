import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { ObjectCanvas } from "@/components/stage/object-canvas";
import { gutter, heading, inner, textLink, title } from "@/components/styles";
import { getProjects } from "@/lib/content";

const description = "Everything we are building, have shipped, or have quietly put down.";
export const metadata: Metadata = { title: "Projects", description };
export const viewport: Viewport = { themeColor: "#06774a" };

// Where each thing was left on the bench.
const SPOTS = [
  { place: "md:col-span-7", tilt: "-rotate-2" },
  { place: "md:col-span-5 md:mt-20", tilt: "rotate-3" },
  { place: "md:col-span-6 md:col-start-4", tilt: "-rotate-1" },
];

const tape = "inline-block bg-[#ffd21f] px-6 py-2 text-paper [clip-path:polygon(0_8%,3%_0,97%_4%,100%_0,98%_50%,100%_100%,96%_94%,3%_100%,0_92%,2%_50%)]";

export default function Lab() {
  const projects = getProjects();
  const live = projects.filter((p) => p.status !== "archive").sort((a, b) => a.status.localeCompare(b.status));

  return (
    <div className="mat">
      <div className={`${gutter} pt-28 pb-20 md:pt-32 md:pb-28`}>
        <div className={inner}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h1 className={title}>Projects.</h1>
            <p className="max-w-[360px] text-lg md:pb-3 md:text-xl">{description}</p>
          </div>

          <ul className="mt-6 grid gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
            {live.map((p, i) => {
              const spot = SPOTS[i % SPOTS.length];
              return (
                <li key={p.slug} className={spot.place}>
                  <Link href={`/lab/${p.slug}`} className="group block text-center">
                    <ObjectCanvas model={p.model} className={`h-[36svh] w-full drop-shadow-[0_30px_24px_rgba(0,0,0,.45)] md:h-[min(34svh,360px)] pointer-events-none`} />
                    <h2 className={`${tape} ${spot.tilt} text-[clamp(40px,6cqw,84px)] font-black leading-none tracking-[-.04em] transition-transform duration-300 group-hover:rotate-0`}>
                      {p.name}
                    </h2>
                    <p className="mt-5 text-lg md:text-2xl">{p.summary}</p>
                    <p className="mt-2 font-black">
                      {p.status === "building" ? "Still on the bench" : "Shipped"}
                      <span className="ml-6 underline decoration-2 underline-offset-8">{p.body ? "Read the story" : "Have a look"}</span>
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* The drawer under the bench. */}
      <section className={`${gutter} bg-[#064a30] py-16 shadow-[inset_0_24px_30px_-24px_rgba(0,0,0,.8)] md:py-24`}>
        <div className={inner}>
          <h2 className={`${heading} mb-10 md:mb-16`}>Shelved.</h2>
          <ul className="flex flex-wrap gap-x-10 gap-y-10">
            {projects
              .filter((p) => p.status === "archive")
              .map((p, i) => (
                <li key={p.slug}>
                  <span className={`inline-block bg-[#dbe4df] px-5 py-2 text-3xl font-black tracking-[-.03em] text-paper line-through decoration-[#c62318] decoration-4 md:text-5xl ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
                    {p.name}
                  </span>
                  <span className="mt-3 block">{p.summary}</span>
                </li>
              ))}
          </ul>
          <Link href="/side-quests" className={`${textLink} mt-14`}>
            Side quests
          </Link>
        </div>
      </section>
    </div>
  );
}
