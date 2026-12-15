"use client";

import { useEffect, useRef, useState } from "react";
import { crawl, exit, offspring, spread, type Bug } from "@/lib/bugs";
import { tone, unlock } from "@/lib/tone";
import { BugArt, Pop } from "./bug";

const HALF = 32;
// The exit: wind up, then fly, each bug a beat after the last.
const WIND = 380;
const FLIGHT = 1300;
const STAGGER = 110;
const TOP = 120; // where they vanish, just under the header
const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319];

/** A dot or star that lives for a moment, then removes itself. */
function sparkle(layer: HTMLElement, x: number, y: number, size: number, color: string, frames: Keyframe[], ms: number) {
  const dot = layer.appendChild(document.createElement("span"));
  dot.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;background:${color};border-radius:50%`;
  dot.animate(frames, { duration: ms, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" }).onfinish = () => dot.remove();
  return dot;
}

/** The goodbye: a four-pointed star and a ring of dots. */
function twinkle(layer: HTMLElement, x: number, y: number) {
  const star = sparkle(layer, x, y, 44, "#f5f8ff", [{ scale: 0, rotate: "0deg" }, { scale: 1.2, rotate: "90deg", offset: 0.35 }, { scale: 0, rotate: "180deg" }], 550);
  star.style.borderRadius = "0";
  star.style.clipPath = "polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)";
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    sparkle(layer, x, y, 8, "#b4adff", [{ translate: "0 0", scale: 1 }, { translate: `${Math.cos(a) * 36}px ${Math.sin(a) * 36}px`, scale: 0 }], 500);
  }
}

const place = (el: HTMLElement, b: Bug) => {
  el.style.transform = `translate(${b.x - HALF}px, ${b.y - HALF}px) rotate(${b.angle + Math.PI / 2}rad)`;
};

/** Easter egg: "Real bugs." lets one out. Pop it and two more turn up. */
export function BugHunt() {
  const [alive, setAlive] = useState<number[]>([]);
  const [splats, setSplats] = useState<{ id: number; x: number; y: number }[]>([]);
  const trigger = useRef<HTMLButtonElement>(null);
  const bugs = useRef(new Map<number, Bug>());
  const nodes = useRef(new Map<number, HTMLButtonElement>());
  const spawned = useRef(0);
  // Set while they are leaving: each bug's starting spot, which way it loops, and how far along it is.
  const flight = useRef<{ start: number; from: Map<number, { x: number; y: number; side: number; trail: number; done: boolean }> } | null>(null);
  const timers = useRef<number[]>([]);
  const layer = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const out = alive.length > 0;

  function spawn(x: number, y: number) {
    bugs.current.set(++spawned.current, { x, y, angle: Math.random() * Math.PI * 2, speed: 55 + Math.random() * 40 });
  }

  function clear() {
    for (const timer of timers.current) window.clearTimeout(timer);
    flight.current = null;
    bugs.current.clear();
    setAlive([]);
    setLeaving(false);
  }

  function leave() {
    if (flight.current || !bugs.current.size) return;
    setLeaving(true);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = new Map<number, { x: number; y: number; side: number; trail: number; done: boolean }>();
    flight.current = { start: performance.now(), from };
    [...bugs.current].forEach(([id, b], i) => {
      from.set(id, { x: b.x, y: b.y, side: b.x > window.innerWidth / 2 ? -1 : 1, trail: 0, done: false });
      const el = nodes.current.get(id);
      if (!el) return;
      el.style.pointerEvents = "none";
      if (calm) return void el.animate({ opacity: [1, 0] }, { duration: 500, fill: "forwards" });
      const delay = i * STAGGER;
      // Crouch, spring, wings out: the same squash and stretch as the letters.
      el.animate({ scale: ["1", "1.35 .65", ".75 1.35", "1.15 .9", "1"], offset: [0, 0.4, 0.65, 0.85, 1] }, { delay, duration: WIND, easing: "ease-in-out" });
      el.animate(
        { scale: [1, 1.4, 0.25], opacity: [1, 1, 0], offset: [0, 0.55, 1] },
        { delay: delay + WIND, duration: FLIGHT, fill: "forwards", easing: "ease-in" },
      );
      timers.current.push(
        window.setTimeout(() => el.toggleAttribute("data-flying", true), delay + WIND * 0.4),
        window.setTimeout(() => tone(NOTES[i % NOTES.length] / 2, NOTES[i % NOTES.length] * 1.5, 0.3, 0.07), delay + WIND * 0.4),
      );
    });
    const total = calm ? 500 : WIND + FLIGHT + (from.size - 1) * STAGGER + 100;
    timers.current.push(window.setTimeout(clear, total));
  }

  function release() {
    if (bugs.current.size) return;
    unlock();
    const at = trigger.current!.getBoundingClientRect();
    spawned.current = 0;
    timers.current = [];
    spawn(at.x + at.width / 2, at.y - HALF);
    setAlive([...bugs.current.keys()]);
    tone(520, 780, 0.15, 0.1);
  }

  function squash(id: number) {
    const b = bugs.current.get(id);
    if (!b || flight.current) return;
    bugs.current.delete(id);
    for (let n = offspring(spawned.current); n > 0; n--) spawn(b.x, b.y);
    setAlive([...bugs.current.keys()]);
    setSplats((all) => [...all, { id, x: b.x, y: b.y }]);
    window.setTimeout(() => setSplats((all) => all.filter((s) => s.id !== id)), 700);
    tone(420, 950, 0.09, 0.14); // a bubble popping, not a squash
    // The last one: a little tune for winning.
    if (!bugs.current.size) [660, 880, 1320].forEach((note, i) => window.setTimeout(() => tone(note, note, 0.2, 0.12), 150 + i * 110));
  }

  useEffect(() => {
    if (!out) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let before = performance.now();
    let frame = requestAnimationFrame(function run(now) {
      const dt = still ? 0 : Math.min((now - before) / 1000, 1 / 30);
      before = now;
      // The big wordmark is off limits: its top is their floor.
      const word = document.querySelector("[data-wordmark]")?.getBoundingClientRect().top ?? window.innerHeight;
      const floor = Math.max(HALF * 4, Math.min(window.innerHeight, word - HALF / 2));
      const width = document.documentElement.clientWidth;
      const leave = flight.current;
      if (leave) {
        let i = 0;
        leave.from.forEach((f, id) => {
          const since = now - leave.start - WIND - i++ * STAGGER;
          const el = nodes.current.get(id);
          if (still || !el || since < 0 || f.done) return;
          const p = Math.min(since / FLIGHT, 1);
          const u = p * p * (3 - 2 * p);
          const inside = (x: number) => Math.min(Math.max(x, HALF), width - HALF);
          const [x, y] = exit(u, f.x, f.y, TOP, f.side);
          const [ax, ay] = exit(u + 0.01, f.x, f.y, TOP, f.side);
          place(el, { x: inside(x), y, angle: Math.atan2(ay - y, ax - x), speed: 0 });
          if (now - f.trail > 45 && p < 0.92) {
            f.trail = now;
            sparkle(layer.current!, inside(x), y, 6 + Math.random() * 6, Math.random() > 0.5 ? "#b4adff" : "#f5f8ff", [{ scale: 1, opacity: 0.9 }, { scale: 0, opacity: 0, translate: "0 14px" }], 600);
          }
          if (p === 1) {
            f.done = true;
            twinkle(layer.current!, inside(x), y);
            tone(1760, 2093, 0.22, 0.09); // ting
          }
        });
      } else {
        bugs.current.forEach((b, id) => crawl(b, dt, Math.sin(now / 500 + id * 2.4) * 2, width, floor, HALF));
        spread([...bugs.current.values()], dt, HALF * 1.6);
        bugs.current.forEach((b, id) => {
          const el = nodes.current.get(id);
          if (el) place(el, b);
        });
      }
      frame = requestAnimationFrame(run);
    });
    const esc = (event: KeyboardEvent) => event.key === "Escape" && leave();
    window.addEventListener("keydown", esc);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", esc);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- leave() only touches refs and setters
  }, [out]);

  // Ignored for five seconds, they take off. A hit restarts the clock.
  useEffect(() => {
    if (!alive.length) return;
    const bored = window.setTimeout(leave, 5000);
    return () => window.clearTimeout(bored);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- as above
  }, [alive]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  return (
    <div>
      Small lab.{" "}
      <button ref={trigger} type="button" onClick={release} className="min-h-11 cursor-pointer">
        Real bugs.
      </button>
      <div ref={layer} className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
        {splats.map((s) => (
          <span key={s.id} className="absolute top-0 left-0 size-16 animate-[splat_.7s_ease-out_forwards]" style={{ translate: `${s.x - HALF}px ${s.y - HALF}px` }}>
            <Pop />
          </span>
        ))}
        {alive.map((id) => (
          <button
            key={id}
            type="button"
            aria-label="Pop the bug"
            ref={(el) => {
              if (!el) return void nodes.current.delete(id);
              nodes.current.set(id, el);
              const b = bugs.current.get(id);
              if (b) place(el, b);
            }}
            // Pointer down, not click: it is a moving target. Click with no pointer is the keyboard.
            onPointerDown={() => squash(id)}
            onClick={(event) => {
              if (event.detail) return;
              squash(id);
              trigger.current?.focus({ preventScroll: true });
            }}
            className="pointer-events-auto absolute top-0 left-0 size-16 cursor-pointer touch-none rounded-full focus-visible:outline-cool"
          >
            <span className="block h-full w-full motion-safe:animate-[pop_.25s_ease-out]">
              <BugArt />
            </span>
          </button>
        ))}
        {out && !leaving && (
          // Under the header, clear of the bugs' favourite places. Last in the layer, so always on top.
          <button
            type="button"
            onClick={() => {
              leave();
              trigger.current?.focus({ preventScroll: true });
            }}
            className="pointer-events-auto absolute top-20 right-3 flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-cool py-1.5 pr-1.5 pl-5 font-black whitespace-nowrap text-paper shadow-lg focus-visible:outline-cool motion-safe:animate-[pop_.25s_ease-out] md:top-24 md:right-6"
          >
            Call off {alive.length === 1 ? "the bug" : `${alive.length} bugs`}
            <svg viewBox="0 0 36 36" className="size-9" aria-hidden="true">
              <circle cx="18" cy="18" r="18" fill="#2a21a8" />
              <path d="m12 12 12 12M24 12 12 24" stroke="#f5f8ff" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
