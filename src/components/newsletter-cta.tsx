import Link from "next/link";
import { signupOpen } from "@/lib/newsletter";
import { PAGE, THEMES, TYPE } from "@/components/stage/themes";
import { gutter, inner, pill } from "./styles";

/** What an issue holds, as a letter on a small pile. The pile fans out when you point at it. */
function Letter() {
  return (
    <div className="group relative">
      {[
        ["-rotate-3 group-hover:-rotate-8", THEMES.beads.field],
        ["rotate-1 group-hover:rotate-8", THEMES.lens.field],
      ].map(([tilt, colour]) => (
        <span key={colour} aria-hidden="true" className={`absolute inset-0 rounded-[20px] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${tilt}`} style={{ background: colour }} />
      ))}
    <div
      className="relative rotate-3 rounded-[20px] p-7 shadow-[0_40px_80px_-20px_rgba(67,56,224,.55)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-0 md:p-10"
      style={{ background: TYPE, color: PAGE.paper }}
    >
      <p className="flex justify-between gap-4 text-sm font-medium" style={{ color: THEMES.lens.deep }}>
        <span>From: bytecraft</span>
        <span>Every two weeks</span>
      </p>
      <ul className="mt-6">
        {["What shipped.", "What broke.", "What we’d do differently."].map((part) => (
          <li key={part} className="border-t border-current/15 py-5 text-[26px] font-black tracking-[-.03em] md:text-[34px]">
            {part}
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}

export function NewsletterCta() {
  return (
    <section aria-labelledby="newsletter" className={`${gutter} overflow-hidden pb-24 md:pb-40`}>
      <div className={`${inner} grid items-center gap-14 border-t border-current/20 pt-14 md:grid-cols-[1.15fr_1fr] md:gap-20 md:pt-24`}>
        <div>
          <h2 id="newsletter" className="text-[clamp(40px,6cqw,84px)] font-black leading-none tracking-[-.04em] text-balance">
            Letters from a small lab.
          </h2>
          <p className="mt-6 max-w-[440px] text-lg leading-relaxed text-muted md:text-xl">
            Every two weeks. Short enough to read while something compiles.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/newsletter" className={`${pill} bg-ink text-paper focus-visible:outline-cool`}>
              About the newsletter
            </Link>
            {!signupOpen() && (
              <p className="flex items-center gap-3">
                <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: THEMES.beads.accent }} />
                Signup is not open yet.
              </p>
            )}
          </div>
        </div>
        <Letter />
      </div>
    </section>
  );
}
