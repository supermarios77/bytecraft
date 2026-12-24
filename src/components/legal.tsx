import { gutter, title } from "@/components/styles";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

export const legalLink = "font-black underline underline-offset-4";
export const email = (
  <a href="mailto:support@bytecraft.cc" className={legalLink}>
    support@bytecraft.cc
  </a>
);

/** A plain document: the privacy and terms pages share it. */
export function Legal({ heading, intro, sections, updated = "14 December 2026" }: { heading: string; intro: React.ReactNode; sections: LegalSection[]; updated?: string }) {
  return (
    <div className={`${gutter} pt-28 pb-20 md:pt-36 md:pb-32`}>
      <article className="mx-auto max-w-[720px] text-lg leading-relaxed">
        <h1 className={title}>{heading}</h1>
        <p className="mt-6 text-muted">Last updated {updated}.</p>
        <div className="mt-8">{intro}</div>
        <nav aria-label="On this page" className="mt-10">
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={`${legalLink} inline-flex min-h-11 items-center`}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-12 scroll-mt-24 border-t border-current/15 pt-8">
            <h2 id={`${s.id}-title`} className="text-3xl font-black leading-tight tracking-[-.03em] md:text-4xl">
              {s.title}
            </h2>
            <div className="mt-4 flex flex-col gap-4 [&_h3]:mt-2 [&_h3]:font-black [&_ul]:list-disc [&_ul]:pl-6">{s.body}</div>
          </section>
        ))}
      </article>
    </div>
  );
}
