"use client";

import { useActionState, useEffect, useRef } from "react";
import { subscribe, type SignupState } from "@/app/(inner)/newsletter/actions";

export function SignupForm({ preview }: { preview: boolean }) {
  const [state, action, pending] = useActionState<SignupState, FormData>(subscribe, {});
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (state.error) input.current?.focus();
  }, [state]);

  if (state.done) {
    return (
      <div role="status" className="flex flex-col gap-2.5">
        <h2 className="text-2xl font-black tracking-[-.02em]">Check your inbox.</h2>
        <p className="max-w-[640px] leading-[1.55]">
          We sent a confirmation link. Click it and you&apos;re in. No link? Look in spam, where the good
          stuff goes to think.
        </p>
        {state.preview && <p className="text-sm text-[#4a5266]">Preview only: nothing was sent.</p>}
      </div>
    );
  }

  const invalid = state.error ? true : undefined;

  return (
    <form noValidate action={action} className="flex flex-col gap-2.5">
      <label htmlFor="email" className="font-bold">
        Email
      </label>
      <input
        ref={input}
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        defaultValue={state.email}
        aria-invalid={invalid}
        aria-describedby={invalid && "email-error"}
        className="min-h-14 w-full rounded-full border-2 border-paper/40 bg-white px-6 placeholder:text-[#5a6274] aria-invalid:border-[#b3261e]"
      />
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state.error && (
        <p id="email-error" role="alert" className="text-sm font-semibold text-[#b3261e]">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="min-h-14 cursor-pointer rounded-full bg-paper text-lg font-black text-cool disabled:cursor-wait disabled:opacity-70">
        {pending ? "Sending" : "Subscribe"}
      </button>
      <p className="text-sm text-[#4a5266]">
        We will send a confirmation email first. Unsubscribe any time. We will take it only slightly
        personally.
      </p>
      {preview && <p className="text-sm text-[#4a5266]">Preview only: nothing is sent or saved.</p>}
    </form>
  );
}
