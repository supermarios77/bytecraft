import type { Metadata } from "next";
import Link from "next/link";
import { gutter, pill, title } from "@/components/styles";
import { signupOpen } from "@/lib/newsletter";
import { confirm } from "../actions";

export const metadata: Metadata = { title: "Confirm your subscription", robots: { index: false } };

export default async function Confirm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { token, done, failed } = await searchParams;
  const state = !signupOpen() ? "closed" : done ? "done" : failed || typeof token !== "string" ? "failed" : "ask";
  const [heading, text] = {
    closed: ["Signup is not open yet.", "There is nothing to confirm."],
    done: ["You’re subscribed.", "Every issue has an unsubscribe link."],
    failed: ["That did not work.", "The link may be incomplete or more than two days old. Sign up again to get a new one."],
    ask: ["One more step.", "Press the button to start receiving the newsletter."],
  }[state];

  return (
    <div className={`${gutter} min-h-[70vh] pt-28 pb-20 md:pt-36`}>
      <div className="mx-auto max-w-[720px]">
        <h1 className={title}>{heading}</h1>
        <p className="mt-6 text-lg md:text-2xl">{text}</p>
        {state === "ask" ? (
          <form action={confirm} className="mt-8">
            <input type="hidden" name="token" value={token as string} />
            <button type="submit" className={`${pill} cursor-pointer bg-ink text-paper focus-visible:outline-cool`}>
              Confirm subscription
            </button>
          </form>
        ) : (
          <Link href={state === "failed" ? "/newsletter" : "/"} className={`${pill} mt-8 bg-ink text-paper focus-visible:outline-cool`}>
            {state === "failed" ? "Sign up again" : "Back to the start"}
          </Link>
        )}
      </div>
    </div>
  );
}
