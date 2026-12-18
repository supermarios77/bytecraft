"use client";

import Link from "next/link";
import { useState } from "react";
import type { Model } from "./models";
import { ObjectCanvas } from "./object-canvas";
import { shade, THEMES, TYPE, wash } from "./themes";

export type StageItem = {
  slug: string;
  name: string;
  status: string;
  line: string;
  model?: Model;
  href: string;
  action: string;
};

export function Stage({ items }: { items: StageItem[] }) {
  const [[index, previous], setShown] = useState([0, 0]);
  const item = items[index];
  const theme = THEMES[item.model ?? "none"];
  const before = THEMES[items[previous].model ?? "none"];

  return (
    <section
      aria-label="Current projects"
      className="relative isolate flex h-svh min-h-[680px] flex-col overflow-hidden md:min-h-[720px]"
      style={{ color: TYPE }}
    >
      <div aria-hidden="true" className={`absolute inset-0 -z-10 ${shade}`} style={wash(before)} />
      {/* The new colour opens in a circle from the bottom, over the old one. */}
      <div key={`wipe-${item.slug}`} aria-hidden="true" className={`stage-wipe absolute inset-0 -z-10 ${shade}`} style={wash(theme)} />

      {/* Sits under the floating navbar that the page provides. */}
      <p className="relative z-20 px-5 pt-[84px] text-center text-base font-bold md:text-[22px]">
        A small lab for software and machine learning.
      </p>

      <h2
        key={`name-${item.slug}`}
        aria-label={item.name}
        className="pointer-events-none absolute inset-x-0 top-[19%] text-center font-black leading-none tracking-[-.04em] whitespace-nowrap lg:top-[24%]"
        style={{ fontSize: `min(${Math.round(180 / item.name.length)}cqw, 40svh)` }}
      >
        {[...item.name].map((letter, i) => (
          <span key={i} aria-hidden="true" className="stage-letter inline-block" style={{ animationDelay: `${i * 35}ms` }}>
            {letter}
          </span>
        ))}
      </h2>

      <ObjectCanvas
        model={item.model}
        breakable={item.model !== "beads"} // prayer beads are not a toy to smash
        className="absolute inset-x-0 top-[31%] z-10 h-[40%] w-full lg:top-[7%] lg:h-[81%] lg:drop-shadow-[-24px_30px_28px_rgba(0,0,0,.35)]"
      />

      <div className="relative z-20 mt-auto flex flex-col gap-4 px-5 pb-4 md:flex-row md:items-end md:justify-between md:px-12">
        <div className="max-w-[440px]" aria-live="polite">
          <p className="text-lg font-medium leading-[1.35] md:text-[25px]">{item.line}</p>
          <p className="mt-2 text-sm">
            Go on, spin it.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          <Link
            href={item.href}
            className="inline-flex min-h-12 items-center rounded-full px-6 text-lg font-black transition-transform hover:-translate-y-0.5 md:min-h-16 md:px-8 md:text-[21px]"
            style={{ background: TYPE, color: theme.deep }}
          >
            {item.action}
          </Link>
          <Link
            href="/hire"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-current px-6 text-lg font-black transition-transform hover:-translate-y-0.5 md:min-h-16 md:px-8 md:text-[21px]"
          >
            Work with us
          </Link>
        </div>
      </div>

      <div className="relative z-20 px-5 pb-4 md:px-12 md:pb-6">
        <div className="relative grid grid-cols-3 gap-x-2 md:grid-flow-col md:grid-cols-none md:auto-cols-fr">
          {/* The bright bar slides to whichever project is on. shortcut: assumes one row, so three on phones. */}
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-[3px] rounded-full bg-current transition-[translate] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
            style={{ width: `calc((100% - ${(items.length - 1) * 8}px) / ${items.length})`, translate: `calc(${index * 100}% + ${index * 8}px)` }}
          />
          {items.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            aria-pressed={i === index}
            onClick={() => i !== index && setShown([i, index])}
            className={`min-h-12 cursor-pointer border-t-[3px] pt-2 text-left text-[15px] leading-tight md:text-[19px] border-current/35 ${i === index ? "font-black" : "font-medium"}`}
          >
            <span className="block md:inline">{p.name}</span>
            <span className="hidden md:inline">, </span>
            <span className="block text-[13px] font-medium md:inline md:text-[19px]">{p.status}</span>
          </button>
        ))}
        </div>
      </div>
    </section>
  );
}
