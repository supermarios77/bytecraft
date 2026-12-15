"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "./nav";

const capsule =
  "pointer-events-auto flex min-h-[52px] items-center rounded-full bg-cool text-paper shadow-[0_10px_30px_-8px_rgba(0,0,0,.45)]";

export function SiteHeader() {
  const path = usePathname();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex items-center justify-between gap-2 px-3 md:top-5 md:px-6">
      {/* The ring is light here because it lands on the dark page, outside the capsule. */}
      <Link href="/" data-capsule className={`${capsule} px-4 text-xl font-black tracking-[-.04em] focus-visible:outline-cool md:px-6 md:text-2xl`}>
        bytecraft
      </Link>
      <nav aria-label="Main" data-capsule className={`${capsule} p-1`}>
        {NAV.map(({ href, label, wide }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className={`${wide ? "max-md:hidden " : ""}flex min-h-11 items-center rounded-full px-2.5 text-[13px] font-black transition-colors hover:bg-[#4338e0] hover:text-white aria-[current=page]:bg-paper aria-[current=page]:text-cool whitespace-nowrap md:px-3 md:text-base lg:px-5`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
