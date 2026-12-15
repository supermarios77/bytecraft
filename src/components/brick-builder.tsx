"use client";

import { useEffect, useRef } from "react";
import type { createBrickScene } from "./stage/brick-scene";

/** A few bricks to fiddle with while you think. Stays mounted so the build survives the next question. */
export function BrickBuilder({ hidden, className }: { hidden: boolean; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createBrickScene>>(null);

  useEffect(() => {
    let gone = false;
    import("./stage/brick-scene").then(({ createBrickScene }) => {
      if (gone) return;
      try {
        scene.current = createBrickScene(canvas.current!);
      } catch {
        // No WebGL: the question still works without the toy.
      }
    });
    return () => {
      gone = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <div hidden={hidden} className={className}>
      <div className="flex h-full flex-col">
        <div className="relative min-h-[220px] flex-1">
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full touch-pan-y select-none" />
        </div>
        <div className="flex items-center justify-center gap-4">
          <p>Go on, rearrange them.</p>
          <button type="button" onClick={() => scene.current?.reset()} className="min-h-12 cursor-pointer px-2 font-black underline decoration-2 underline-offset-8">
            Start again
          </button>
        </div>
      </div>
    </div>
  );
}
