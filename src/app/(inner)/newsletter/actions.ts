"use server";

import { redirect } from "next/navigation";
import { showDrafts } from "@/lib/content";
import { addSubscriber, readToken, sendConfirmation, signupOpen } from "@/lib/newsletter";
import { signupError } from "@/lib/signup";

export type SignupState = { email?: string; error?: string; done?: boolean; preview?: boolean };

export async function subscribe(_previous: SignupState, data: FormData): Promise<SignupState> {
  const email = String(data.get("email") ?? "").trim().toLowerCase();
  const invalid = signupError(email);
  if (invalid) return { email, error: invalid.message };
  if (data.get("company")) return { done: true }; // Hidden field: only bots fill it in.
  if (!signupOpen()) return showDrafts ? { done: true, preview: true } : { email, error: "Signup is not open yet." };
  if (!(await sendConfirmation(email))) return { email, error: "We could not send the email. Please try again later." };
  return { done: true };
}

// A button, not the link itself: mail scanners open links and must not subscribe anyone.
export async function confirm(data: FormData) {
  const email = signupOpen() ? readToken(String(data.get("token") ?? "")) : null;
  const ok = email ? await addSubscriber(email) : false;
  redirect(`/newsletter/confirm?${ok ? "done" : "failed"}=1`);
}
