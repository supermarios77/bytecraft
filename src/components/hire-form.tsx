"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { enquire, type EnquiryState } from "@/app/(inner)/hire/actions";
import { BrickBuilder } from "@/components/brick-builder";
import { ObjectCanvas } from "@/components/stage/object-canvas";
import { THEMES, TYPE } from "@/components/stage/themes";
import { signupError } from "@/lib/signup";
import { pill } from "./styles";

const steps = [
  { name: "making", model: undefined, question: "What are you making?", placeholder: "e.g. a booking app" },
  { name: "for", model: "people", question: "Who is it for?", placeholder: "e.g. people who cut hair" },
  { name: "stuck", model: "knot", question: "Where are you stuck?", placeholder: "e.g. nobody signs up" },
  { name: "email", model: "plane", question: "Where do we write back?", placeholder: "you@example.com" },
] as const;

const layout = "grid flex-1 grid-rows-[1fr_auto] gap-6 md:grid-cols-[6fr_5fr] md:grid-rows-1 md:items-center md:gap-10";

/** One question owns the screen at a time; the answers go to our inbox together. */
export function HireForm({ preview }: { preview: boolean }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(enquire, {});
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false); // Don't grab focus on arrival, only after the visitor moves.
  const last = step === steps.length - 1;

  useEffect(() => {
    if (moved.current) form.current?.querySelector<HTMLElement>(`[name="${steps[step].name}"]`)?.focus();
  }, [step]);

  function go(to: number) {
    moved.current = true;
    setProblem("");
    setStep(to);
  }

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    const { name } = steps[step];
    const input = event.currentTarget.elements.namedItem(name) as HTMLInputElement;
    const wrong = name === "email" ? signupError(input.value)?.message : name === "making" && !input.value.trim() ? "Tell us what you are making, even roughly." : "";
    if (wrong) {
      event.preventDefault();
      setProblem(wrong);
      input.focus();
    } else if (!last) {
      event.preventDefault();
      go(step + 1);
    }
  }

  if (state.done) {
    return (
      <div role="status" className="m-auto text-center">
        <h2 className="text-[clamp(96px,22cqw,300px)] font-black leading-none tracking-[-.045em]">Sent.</h2>
        <p className="mt-6 text-2xl md:text-4xl">We will reply to the address you gave.</p>
        {state.preview && <p className="mt-4">Preview only: nothing was sent.</p>}
      </div>
    );
  }

  const error = problem || (last ? state.error?.message : "");

  return (
    <form ref={form} noValidate action={action} onSubmit={submit} className={`${layout} ${step === 0 ? "max-md:grid-rows-[auto_1fr]" : ""}`}>
      {/* Out of flow, so the canvas's own pixel size can't push the button off the screen. */}
      {/* On a phone the bricks sit under the question, so Next stays on the first screen. */}
      <div className={`relative min-h-[180px] md:order-last md:h-[68svh] ${step === 0 ? "order-last" : ""}`}>
        {step > 0 && <ObjectCanvas model={steps[step].model} className="absolute inset-0 h-full w-full" />}
        {/* The first question gets bricks you can actually build with. */}
        <BrickBuilder hidden={step > 0} className="h-full" />
      </div>
      <div>
        <p aria-live="polite" className="text-lg font-black">
          {step + 1} of {steps.length}
        </p>
        {steps.map((s, i) => (
          <div key={s.name} hidden={i !== step}>
            <label htmlFor={s.name} className="mt-3 block text-balance text-[clamp(44px,7cqw,96px)] font-black leading-[.98] tracking-[-.045em]">
              {s.question}
            </label>
            <input
              id={s.name}
              name={s.name}
              type={s.name === "email" ? "email" : "text"}
              autoComplete={s.name === "email" ? "email" : "off"}
              enterKeyHint={i === steps.length - 1 ? "send" : "next"}
              maxLength={2000}
              placeholder={s.placeholder}
              defaultValue={state.values?.[s.name]}
              onChange={() => setProblem("")}
              aria-invalid={(i === step && !!error) || undefined}
              aria-describedby={i === step && error ? "enquiry-error" : undefined}
              // No outlines: focus turns the blank solid, which is easier to see.
              className="mt-6 min-h-20 w-full min-w-0 rounded-full bg-cool/15 px-7 text-2xl font-black outline-none transition-colors placeholder:text-current/70 focus:bg-cool focus:text-paper focus:placeholder:text-paper/55 focus-visible:outline-none md:text-3xl"
            />
          </div>
        ))}
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <p id="enquiry-error" role="alert" className="min-h-8 pt-3 text-lg font-black">
          {error}
        </p>
        <div className="mt-3 flex items-center gap-6">
          <button type="submit" disabled={pending} className={`${pill} min-h-16 cursor-pointer justify-center px-12 text-2xl disabled:cursor-wait disabled:opacity-70`} style={{ background: TYPE, color: THEMES.lens.deep }}>
            {pending ? "Sending" : last ? "Send it" : "Next"}
          </button>
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="min-h-12 cursor-pointer px-2 text-lg font-black underline decoration-2 underline-offset-8">
              Back
            </button>
          )}
        </div>
        <p className="mt-4">
          We use it only to reply.{" "}
          <a href="/privacy#email" className="inline-flex min-h-11 items-center font-black underline underline-offset-4">
            Privacy
          </a>
        </p>
        {preview && <p>Preview only: nothing is sent.</p>}
      </div>
    </form>
  );
}
