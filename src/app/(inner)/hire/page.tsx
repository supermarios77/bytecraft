import type { Metadata, Viewport } from "next";
import { HireForm } from "@/components/hire-form";
import { shade, THEMES, TYPE, wash } from "@/components/stage/themes";
import { gutter, inner, pill } from "@/components/styles";
import { showDrafts } from "@/lib/content";
import { signupOpen } from "@/lib/newsletter";

const description = "Apps, pages and AI experiments from a small team. Tell us what you are making and where you are stuck.";
export const metadata: Metadata = { title: "Hire us", description };
export const viewport: Viewport = { themeColor: THEMES.lens.deep };

export default function Hire() {
  return (
    <>
      {/* The whole page is the form. */}
      <section className={`${shade} ${gutter} flex min-h-svh flex-col pt-24 pb-10`} style={{ ...wash(THEMES.lens), color: TYPE }}>
        <div className={`${inner} flex w-full flex-1 flex-col`}>
          <h1 className="text-xl font-black tracking-[-.02em] md:text-2xl">Hire us. It does not need to be tidy.</h1>
          {signupOpen() || showDrafts ? (
            <HireForm preview={!signupOpen()} />
          ) : (
            <a href="mailto:support@bytecraft.cc?subject=Working%20together" className={`${pill} mt-10 self-start bg-cool text-paper`}>
              Email support@bytecraft.cc
            </a>
          )}
        </div>
      </section>
    </>
  );
}
