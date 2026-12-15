"use client";

import { useEffect, useRef } from "react";
import { collide, step, type Loose } from "@/lib/fall";
import { tone, unlock } from "@/lib/tone";

const NAME = [..."bytecraft"];
// One note per letter, so a swipe plays a scale up or down.
const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];

/** The footer wordmark. Easter egg: swipe across every letter and it falls apart, then climbs back. */
export function BigName() {
  const word = useRef<HTMLParagraphElement>(null);
  const seen = useRef(new Set<number>());
  const last = useRef({ at: 0, x: 0 });
  // Where each letter lives, measured once per fall: reading layout on every frame is what stutters.
  const homes = useRef<{ left: number; top: number; width: number; height: number }[]>([]);
  const loose = useRef<Loose[] | null>(null);
  const frame = useRef(0);
  const settle = useRef(0);
  const calmAt = useRef(0);

  useEffect(() => {
    const gestures = ["pointerup", "keydown"] as const;
    for (const type of gestures) window.addEventListener(type, unlock);
    return () => {
      for (const type of gestures) window.removeEventListener(type, unlock);
      cancelAnimationFrame(frame.current);
      window.clearTimeout(settle.current);
    };
  }, []);

  const spans = () => [...word.current!.children] as HTMLSpanElement[];
  const between = (a: number, b: number) => a + Math.random() * (b - a);

  /** A crossed letter springs up and stays up, so you can see what is left. */
  function lift(span: HTMLSpanElement, n: number) {
    span.style.translate = "0 -.18em";
    span.style.rotate = n % 2 ? "7deg" : "-7deg";
    span.style.color = "#b4adff"; // a light tint of the footer cobalt
    if (navigator.userActivation?.hasBeenActive) unlock(); // clicked before the footer existed
    tone(NOTES[n], NOTES[n] * 0.98, 0.18, 0.12);
    span.animate([{ scale: "1" }, { scale: ".86 1.18" }, { scale: "1.08 .94" }, { scale: "1" }], { duration: 360, easing: "ease-out" });
  }

  function rest() {
    for (const span of spans()) span.style.translate = span.style.rotate = span.style.color = "";
    seen.current.clear();
  }

  function home() {
    loose.current = null;
    frame.current = 0;
    for (const span of spans()) {
      span.style.transition = "transform .8s cubic-bezier(.16,1,.3,1)";
      span.style.transform = "";
      span.style.color = "";
    }
  }

  function fall() {
    const h = word.current!.clientHeight;
    const width = word.current!.clientWidth;
    homes.current = spans().map((span) => ({ left: span.offsetLeft, top: span.offsetTop, width: span.offsetWidth, height: span.offsetHeight }));
    loose.current = NAME.map(() => ({ x: 0, y: -0.18 * h, r: 0, vx: between(-2.5, 2.5) * h, vy: between(-7, -3) * h, vr: between(-360, 360) }));
    calmAt.current = performance.now() + 6000;
    window.clearTimeout(settle.current);
    const letters = spans();
    for (const span of letters) {
      span.style.transition = "none";
      span.style.translate = span.style.rotate = "";
    }
    let before = performance.now();
    const run = (now: number) => {
      if (now > calmAt.current) return home();
      const dt = Math.min((now - before) / 1000, 1 / 30);
      before = now;
      letters.forEach((_, i) => {
        const b = loose.current![i];
        const at = homes.current[i];
        const speed = b.vy;
        step(b, dt, 10 * h, -at.left, width - at.left - at.width);
        // Landed: the harder the hit, the louder the thud.
        if (speed > h && b.vy <= 0 && b.y === 0) tone(150 + i * 12, 55, 0.12, Math.min(speed / (30 * h), 0.25));
      });
      collide(homes.current.map((at, i) => ({ b: loose.current![i], cx: at.left + at.width / 2, cy: at.top + at.height / 2, r: Math.max(at.width / 2, h * 0.28) })));
      letters.forEach((span, i) => {
        const b = loose.current![i];
        span.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.r}deg)`;
      });
      frame.current = requestAnimationFrame(run);
    };
    frame.current = requestAnimationFrame(run);
  }

  function move(event: React.PointerEvent) {
    const box = word.current!.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const stale = event.timeStamp - last.current.at > 1500;
    // A fast swipe reports only a few points, so take everything crossed since the last one.
    const from = stale ? x : last.current.x;
    last.current = { at: event.timeStamp, x };
    const [low, high] = [Math.min(from, x), Math.max(from, x)];

    if (loose.current) {
      // Flick whatever the pointer passes through.
      loose.current.forEach((b, i) => {
        const at = homes.current[i];
        const left = at.left + b.x;
        const top = at.top + b.y;
        if (left > high || left + at.width < low || y < top || y > top + at.height) return;
        if (b.vy >= 0) tone(NOTES[i], NOTES[i] * 1.5, 0.1, 0.08); // once per flick, not per pointer event
        b.vx = (x - from) * 20;
        b.vy = -4 * box.height;
        b.vr = (x - from) * 10;
        calmAt.current = performance.now() + 4000;
      });
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (stale) rest();
    spans().forEach((span, i) => {
      if (seen.current.has(i) || span.offsetLeft >= high || span.offsetLeft + span.offsetWidth <= low) return;
      seen.current.add(i);
      lift(span, i);
    });
    window.clearTimeout(settle.current);
    if (seen.current.size === NAME.length) {
      seen.current.clear();
      fall();
    } else settle.current = window.setTimeout(rest, 1500);
  }

  return (
    <p
      ref={word}
      aria-hidden="true"
      data-wordmark
      onPointerMove={move}
      className="relative touch-pan-y pt-2 pb-[.06em] text-center text-[21.5cqw] font-black leading-none tracking-[-.04em] whitespace-nowrap select-none"
    >
      {NAME.map((letter, n) => (
        <span key={n} className="inline-block will-change-transform motion-safe:transition-[translate,rotate,color] motion-safe:duration-150 motion-safe:ease-out">
          {letter}
        </span>
      ))}
    </p>
  );
}
