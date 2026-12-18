"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "./nav";

const capsule =
  "pointer-events-auto flex min-h-[52px] items-center rounded-full bg-cool text-paper shadow-[0_10px_30px_-8px_rgba(0,0,0,.45)]";

const item =
  "flex min-h-11 items-center rounded-full px-2.5 text-[13px] font-black transition-colors whitespace-nowrap md:px-3 md:text-base lg:px-5";
const plain = "hover:bg-[#4338e0] hover:text-white aria-[current=page]:bg-paper aria-[current=page]:text-cool";
// "Hire us" is the second main action, so it is the one filled pill in the bar.
const filled = "bg-[#4338e0] text-white hover:bg-[#2a1fa8] aria-[current=page]:bg-paper aria-[current=page]:text-cool";

export function SiteHeader() {
  const path = usePathname();
  // Remember which page the menu was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const setOpen = (v: boolean) => setOpenOn(v ? path : null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // setOpen only closes over setOpenOn, which is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
      <div className="flex items-center justify-between gap-2">
        {/* The ring is light here because it lands on the dark page, outside the capsule. */}
        <Link href="/" data-capsule className={`${capsule} px-4 text-xl font-black tracking-[-.04em] focus-visible:outline-cool md:px-6 md:text-2xl`}>
          bytecraft
        </Link>

        {/* Desktop: every link. */}
        <nav aria-label="Main" data-capsule className={`${capsule} p-1 max-md:hidden`}>
          {NAV.map(({ href, label, cta }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={`${item} ${cta ? filled : plain}`}>
              {label}
            </Link>
          ))}
        </nav>

        {/* Phone: the two actions that matter, plus a menu for the rest. */}
        <div data-capsule className={`${capsule} p-1 md:hidden`}>
          <Link href="/lab" aria-current={path === "/lab" ? "page" : undefined} className={`${item} ${plain}`}>
            Projects
          </Link>
          <Link href="/hire" aria-current={path === "/hire" ? "page" : undefined} className={`${item} ${filled}`}>
            Hire us
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className={`${item} ${plain} cursor-pointer`}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="All pages"
          data-capsule
          className="pointer-events-auto mt-2 flex flex-col rounded-[28px] bg-cool p-2 text-paper shadow-[0_10px_30px_-8px_rgba(0,0,0,.45)] md:hidden"
        >
          {NAV.map(({ href, label, cta }) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className={`flex min-h-12 items-center rounded-full px-4 text-lg font-black ${cta ? filled : plain}`}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
