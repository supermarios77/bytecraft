import Link from "next/link";
import { THEMES, TYPE } from "@/components/stage/themes";
import { NAV } from "./nav";
import { heading, pill } from "./styles";

// Ends where the page began: cobalt, and one very large word.
export function SiteFooter() {
  return (
    <footer
      className="overflow-hidden px-5 pt-16 md:px-12 md:pt-28"
      style={{ color: TYPE, background: `radial-gradient(ellipse 90% 80% at 50% 110%, ${THEMES.lens.glow}, ${THEMES.lens.deep} 75%)` }}
    >
      <div className="flex flex-col gap-12 md:flex-row md:justify-between">
        <div className="max-w-[640px]">
          <p className={heading}>Something broken? Probably our fault.</p>
          <a
            href="mailto:support@bytecraft.cc"
            className={`${pill} mt-8 focus-visible:outline-cool md:text-[21px]`}
            style={{ background: TYPE, color: THEMES.lens.deep }}
          >
            support@bytecraft.cc
          </a>
          <Link href="/support" className="mt-4 flex min-h-11 w-fit items-center font-black underline decoration-2 underline-offset-8 hover:decoration-4">
            Help with our apps
          </Link>
        </div>
        <nav aria-label="Site" className="flex flex-col items-start">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-12 items-center text-[28px] font-black tracking-[-.03em] transition-transform duration-300 hover:translate-x-3 md:text-[40px]"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 border-t border-current/30 py-3 md:mt-24">
        <p>Small lab. Real bugs.</p>
        <div className="flex gap-6">
          {[["/privacy", "Privacy"], ["/terms", "Terms"]].map(([href, label]) => (
            <Link key={href} href={href} className="flex min-h-11 items-center underline-offset-8 hover:underline">
              {label}
            </Link>
          ))}
        </div>
        <a href="#top" className="flex min-h-11 items-center font-black underline-offset-8 hover:underline">
          Back to the top
        </a>
      </div>
      <p aria-hidden="true" className="pt-2 pb-[.06em] text-center text-[21.5cqw] font-black leading-none tracking-[-.04em] whitespace-nowrap select-none">
        {[..."bytecraft"].map((letter, n) => (
          <span key={n} className="inline-block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-[.14em]">
            {letter}
          </span>
        ))}
      </p>
    </footer>
  );
}
