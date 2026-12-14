import type { Metadata } from "next";
import { gutter, heading, pill, title } from "@/components/styles";
import { getProjects } from "@/lib/content";

const description = "Help with Tasbihly, PagePocket and anything else from bytecraft.";
export const metadata: Metadata = { title: "Support", description };

// Plain copy on purpose: support pages get no jokes.
const mail = (subject: string) => `mailto:support@bytecraft.cc?subject=${encodeURIComponent(subject)}`;

export default function Support() {
  const apps = getProjects().filter((p) => p.status === "shipped");

  return (
    <div className={`${gutter} pt-28 pb-20 md:pt-36 md:pb-32`}>
      <div className="mx-auto max-w-[800px]">
        <h1 className={title}>Support.</h1>
        <p className="mt-6 text-lg md:text-2xl">
          Email{" "}
          <a href={mail("Support")} className="inline-block py-2 font-black underline decoration-2 underline-offset-8">
            support@bytecraft.cc
          </a>{" "}
          and tell us what went wrong.
        </p>

        <section aria-labelledby="apps" className="mt-16 md:mt-24">
          <h2 id="apps" className={heading}>
            Which app is it?
          </h2>
          <ul className="mt-6">
            {apps.map((app) => (
              <li key={app.slug} className="flex flex-col items-start gap-4 border-t border-current/15 py-8 last:border-b md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-3xl font-black tracking-[-.03em]">{app.name}</h3>
                  <p className="mt-1 text-muted">{app.summary}</p>
                </div>
                <a href={mail(`${app.name} support`)} className={`${pill} shrink-0 bg-ink text-paper`}>
                  Email about {app.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="include" className="mt-16 md:mt-24">
          <h2 id="include" className={heading}>
            What to include.
          </h2>
          <ul className="mt-6 list-disc pl-6 text-lg leading-relaxed md:text-xl">
            <li>The name of the app.</li>
            <li>Your iPhone model and iOS version.</li>
            <li>What you did, what you expected and what happened.</li>
            <li>A screenshot, if you have one.</li>
          </ul>
          <p className="mt-6 text-muted">Please do not send passwords or payment details.</p>
        </section>
      </div>
    </div>
  );
}
