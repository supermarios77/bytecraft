"use server";

import { showDrafts } from "@/lib/content";
import { sendEnquiry, signupOpen } from "@/lib/newsletter";
import { signupError } from "@/lib/signup";

export type EnquiryState = { values?: Record<string, string>; error?: { field: string; message: string }; done?: boolean; preview?: boolean };

export async function enquire(_previous: EnquiryState, data: FormData): Promise<EnquiryState> {
  const values = Object.fromEntries(["email", "making", "for", "stuck"].map((name) => [name, String(data.get(name) ?? "").trim().slice(0, 2000)]));
  const fail = (field: string, message: string) => ({ values, error: { field, message } });
  const invalid = signupError(values.email);
  if (invalid) return fail("email", invalid.message);
  if (!values.making) return fail("making", "Tell us what you are making, even roughly.");
  if (data.get("company")) return { done: true }; // Hidden field: only bots fill it in.
  if (!signupOpen()) return showDrafts ? { done: true, preview: true } : fail("", "This form is not working yet. Email support@bytecraft.cc instead.");
  if (!(await sendEnquiry(values))) return fail("", "We could not send that. Try again, or email support@bytecraft.cc.");
  return { done: true };
}
