"use client";

import { useEffect, useRef, useState } from "react";
import type { Model } from "./models";
import type { createScene } from "./scene";

/** A canvas holding one 3D object. Decorative: everything it shows is also in the text. */
export function ObjectCanvas({ model, breakable, className }: { model?: Model; breakable?: boolean; className: string }) {
  const [scene, setScene] = useState<ReturnType<typeof createScene>>();
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let made: ReturnType<typeof createScene> | undefined;
    let gone = false;
    // three.js loads after the text, and only where there is an object.
    import("./scene").then(({ createScene }) => {
      if (gone) return;
      try {
        made = createScene(canvas.current!);
        setScene(made);
      } catch {
        // No WebGL: the name, copy and controls work without the object.
      }
    });
    return () => {
      gone = true;
      made?.dispose();
    };
  }, []);

  useEffect(() => scene?.show(model, breakable), [scene, model, breakable]);

  return <canvas ref={canvas} aria-hidden="true" className={`cursor-grab touch-pan-y active:cursor-grabbing ${className}`} />;
}
