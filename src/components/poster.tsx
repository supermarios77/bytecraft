import { ObjectCanvas } from "@/components/stage/object-canvas";
import type { Model } from "@/components/stage/models";
import { shade, THEMES, TYPE, wash } from "@/components/stage/themes";
import { gutter, inner } from "./styles";

/** The home stage, held still: a huge name, the object in front of it, small text on the deep edge. */
export function Poster({ name, model, theme = model, children }: { name: string; model?: Model; theme?: Model | "none"; children: React.ReactNode }) {
  return (
    <div className={`${shade} relative flex min-h-[100svh] flex-col justify-end`} style={{ ...wash(THEMES[theme ?? "none"]), color: TYPE }}>
      <h1
        className="absolute inset-x-0 top-[18%] px-3 text-center font-black leading-none tracking-[-.04em] whitespace-nowrap"
        style={{ fontSize: `min(${Math.round(170 / name.length)}cqw, 40svh)` }}
      >
        {name}
      </h1>
      {model && <ObjectCanvas model={model} className="absolute inset-x-0 top-[26%] h-[50%] w-full md:top-[22%] md:h-[58%]" />}
      {/* Clicks fall through to the object except on the text itself. */}
      <div className={`${gutter} pointer-events-none relative pb-10`}>
        <div className={`${inner} pointer-events-auto`}>{children}</div>
      </div>
    </div>
  );
}
