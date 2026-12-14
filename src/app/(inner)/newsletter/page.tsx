import type { Metadata, Viewport } from "next";
import { SignupForm } from "@/components/signup-form";
import { gutter, heading, inner } from "@/components/styles";
import { showDrafts } from "@/lib/content";
import { signupOpen } from "@/lib/newsletter";

const description = "A short email every two weeks about what we built, what broke and what we learned.";
export const metadata: Metadata = { title: "Newsletter", description };
export const viewport: Viewport = { themeColor: "#c01f16" };

// Made-up sample issues.
const examples = [
  { title: "The offline browser that wanted Wi-Fi", text: "What went wrong, how we found it, and the fix." },
];

export default function Newsletter() {
  return (
    <div className="airmail">
      <div className={`${gutter} pt-28 pb-20 md:pt-32 md:pb-28`}>
        <div className={`${inner} grid items-start gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
          <div className="lg:sticky lg:top-36 lg:pt-10">
            <h1 className="text-[clamp(52px,6.6cqw,88px)] font-black leading-[.94] tracking-[-.04em] text-balance">Letters from a small lab.</h1>
            <p className="mt-8 max-w-[440px] text-lg md:text-2xl">{description}</p>
          </div>

          {/* The letter, in its airmail envelope. You sign up by filling it in. */}
          <div className="envelope relative mx-auto w-full max-w-[620px] rotate-1 p-3 shadow-[0_40px_70px_-20px_rgba(0,0,0,.6)] md:p-4">
            <div className="bg-cool p-6 text-paper md:px-10 md:py-7">
              <div className="flex items-start justify-between gap-4">
                <p className="font-black">From: bytecraft</p>
                <p className="stamp w-28 rotate-6 px-3 py-3 text-center text-lg font-black leading-tight text-cool">Every two weeks</p>
              </div>
              <ul className="mt-3 mb-6">
                {["What shipped.", "What broke.", "What we’d do differently."].map((part) => (
                  <li key={part} className="border-b-2 border-current/15 py-3 text-[26px] font-black tracking-[-.03em] md:text-[30px]">
                    {part}
                  </li>
                ))}
              </ul>
              {/* Without an email service, production must not accept addresses or claim success. */}
              {signupOpen() || showDrafts ? (
                <SignupForm preview={!signupOpen()} />
              ) : (
                <>
                  <h2 className="text-2xl font-black tracking-[-.02em]">Signup is not open yet.</h2>
                  <p className="mt-2 text-[#4a5266]">We have not connected an email service, so there is nowhere to send your address.</p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className={`${inner} mt-24 grid gap-16 md:mt-32 ${showDrafts ? "md:grid-cols-[1.3fr_1fr]" : ""}`}>
          {showDrafts && (
            <section>
              <h2 className={heading}>What lands in your inbox.</h2>
              <p className="mt-4 mb-8">A sample issue. It stays off the live site.</p>
              {examples.map((issue) => (
                <article key={issue.title} className="border-t-2 border-current/40 py-6">
                  <h3 className="text-2xl font-black tracking-[-.02em] text-balance md:text-4xl">{issue.title}</h3>
                  <p className="mt-3">{issue.text}</p>
                </article>
              ))}
            </section>
          )}
          <section>
            <h2 className={heading}>Who writes it.</h2>
            <p className="mt-4 max-w-[480px] text-lg md:text-2xl">We do. AI helps with the first draft. A human edits it and takes the blame.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
