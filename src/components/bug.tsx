"use client";

import { useId } from "react";

// The footer bug: a cartoon one on purpose, never realistic, because some people fear the real thing.
// Its own component so a real drawing can replace it. The `bug-*` classes are animated in globals.css.
const legs = { fill: "none", stroke: "#f5f8ff", strokeWidth: 3.5, strokeLinecap: "round" } as const;

export function BugArt() {
  const skin = useId();
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id={skin} cx="20" cy="24" r="21" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e9e6ff" />
          <stop offset=".55" stopColor="#b4adff" />
          <stop offset="1" stopColor="#7a72f5" />
        </radialGradient>
      </defs>
      <ellipse cx="26" cy="33" rx="12" ry="13" fill="#0d0850" opacity=".3" />
      <g className="bug-legs" {...legs}>
        <path d="M16 21q-6-1-9-6M33 29q6-1 10 1M16 36q-6 2-8 7" />
      </g>
      <g className="bug-legs bug-legs-b" {...legs}>
        <path d="M32 21q6-1 9-6M15 29q-6-1-10 1M32 36q6 2 8 7" />
      </g>
      <g fill="#f5f8ff">
        <ellipse className="bug-wing bug-wing-left" cx="7" cy="29" rx="10" ry="6" />
        <ellipse className="bug-wing bug-wing-right" cx="41" cy="29" rx="10" ry="6" />
      </g>
      <path d="M20 9q-2-6-7-6M28 9q2-6 7-6" fill="none" stroke="#f5f8ff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="13" cy="3" r="2.5" fill="#b4adff" />
      <circle cx="35" cy="3" r="2.5" fill="#b4adff" />
      <ellipse cx="24" cy="30" rx="12" ry="14" fill={`url(#${skin})`} />
      <path d="M24 20v23" stroke="#2a21a8" strokeWidth="1.8" strokeLinecap="round" />
      <g fill="#2a21a8">
        <circle cx="18.5" cy="29" r="2" />
        <circle cx="29.5" cy="29" r="2" />
        <circle cx="19.5" cy="37" r="1.5" />
        <circle cx="28.5" cy="37" r="1.5" />
      </g>
      <circle cx="24" cy="14" r="9" fill="#f5f8ff" />
      <g className="bug-eyes">
        <circle cx="20.5" cy="12.5" r="2.8" fill="#1c1580" />
        <circle cx="27.5" cy="12.5" r="2.8" fill="#1c1580" />
        <circle cx="21.4" cy="11.5" r="1" fill="#fff" />
        <circle cx="28.4" cy="11.5" r="1" fill="#fff" />
      </g>
    </svg>
  );
}

export function Pop() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" aria-hidden="true">
      <circle cx="32" cy="32" r="20" fill="none" stroke="#b4adff" strokeWidth="2.5" />
      <g fill="#f5f8ff">
        <path d="M32 2q1 7 6 8-5 1-6 8-1-7-6-8 5-1 6-8Z" />
        <path d="M56 36q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6Z" />
        <path d="M9 40q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6Z" />
      </g>
      <g fill="#b4adff">
        <circle cx="10" cy="14" r="4" />
        <circle cx="55" cy="14" r="3" />
        <circle cx="32" cy="60" r="3.5" />
      </g>
    </svg>
  );
}
