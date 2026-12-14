"use client";

import { useState } from "react";
import { signupError } from "@/lib/signup";

// Preview only: no email service is connected, so nothing is sent or saved.
// The page renders this outside production only.
export function SignupForm() {
  const [error, setError] = useState<ReturnType<typeof signupError>>(null);
  const [done, setDone] = useState(false);

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = signupError(String(data.get("email")));
    setError(next);
    setDone(!next);
    if (next) event.currentTarget.querySelector<HTMLInputElement>('[name="email"]')?.focus();
  }

  if (done) {
    return (
      <div role="status" className="flex flex-col gap-2.5">
        <h2 className="text-2xl font-black tracking-[-.02em]">Check your inbox.</h2>
        <p className="max-w-[640px] leading-[1.55]">
          We sent a confirmation link. Click it and you&apos;re in. No link? Look in spam, where the good
          stuff goes to think.
        </p>
        <p className="text-sm text-[#4a5266]">Preview only: nothing was sent.</p>
      </div>
    );
  }

  const invalid = error ? true : undefined;

  return (
    <form noValidate onSubmit={submit} onChange={() => setError(null)} className="flex flex-col gap-2.5">
      <label htmlFor="email" className="font-bold">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        aria-invalid={invalid}
        aria-describedby={invalid && "email-error"}
        className="min-h-14 w-full rounded-full border-2 border-paper/40 bg-white px-6 placeholder:text-[#5a6274] aria-invalid:border-[#b3261e]"
      />
      {error && (
        <p id="email-error" role="alert" className="text-sm font-semibold text-[#b3261e]">
          {error.message}
        </p>
      )}
      <button type="submit" className="min-h-14 cursor-pointer rounded-full bg-paper text-lg font-black text-cool">
        Subscribe
      </button>
      <p className="text-sm text-[#4a5266]">
        We will send a confirmation email first. Unsubscribe any time. We will take it only slightly
        personally.
      </p>
      <p className="text-sm text-[#4a5266]">Preview only: nothing is sent or saved.</p>
    </form>
  );
}
