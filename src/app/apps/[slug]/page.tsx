import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ObjectCanvas } from "@/components/stage/object-canvas";
import { shade, THEMES, TYPE, wash } from "@/components/stage/themes";
import { gutter, inner, pill } from "@/components/styles";
import { getProjects } from "@/lib/content";

export const dynamicParams = false;

// Plain on purpose: these pages have their own header and footer, with no newsletter and no jokes.
const apps = () => getProjects().filter((p) => p.facts);
const find = async (params: PageProps<"/apps/[slug]">["params"]) => {
  const { slug } = await params;
  return apps().find((p) => p.slug === slug);
};

export function generateStaticParams() {
  return apps().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = await find(params);
  return { title: app?.name, description: app?.summary };
}

const capsule = "pointer-events-auto flex min-h-[52px] items-center rounded-full bg-cool px-5 font-black text-paper md:px-6";
const footLink = "flex min-h-11 items-center underline-offset-8 hover:underline";

export default async function App({ params }: PageProps<"/apps/[slug]">) {
  const app = await find(params);
  if (!app) notFound();
  const theme = THEMES[app.model ?? "none"];

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-between px-3 md:top-5 md:px-6">
        <Link href="/" data-capsule className={`${capsule} text-xl tracking-[-.04em] focus-visible:outline-cool md:text-2xl`}>
          bytecraft
        </Link>
        <Link href="/support" data-capsule className={`${capsule} focus-visible:outline-cool`}>
          Support
        </Link>
      </header>

      <main>
        <section className={`${shade} ${gutter} flex min-h-svh flex-col pt-24 pb-10`} style={{ ...wash(theme), color: TYPE }}>
          <h1 className="text-center text-[clamp(56px,15cqw,220px)] font-black leading-none tracking-[-.045em]">{app.name}</h1>
          <div className="relative min-h-[260px] flex-1">
            <ObjectCanvas model={app.model} className="absolute inset-0 h-full w-full" />
          </div>
          <div className={`${inner} flex w-full flex-col gap-5 md:flex-row md:items-center md:justify-between`}>
            <p className="max-w-[560px] text-xl md:text-3xl">{app.summary}</p>
            {app.appStore && (
              <a href={app.appStore} className={`${pill} shrink-0 justify-center`} style={{ background: TYPE, color: theme.deep }}>
                Get it on the App Store
              </a>
            )}
          </div>
        </section>

        <div className={`${gutter} py-20 md:py-36`}>
          <ul className={inner}>
            {app.facts!.map((fact) => (
              <li key={fact.title} className="grid gap-3 py-8 md:grid-cols-2 md:gap-12 md:py-12">
                <h2 className="text-4xl font-black leading-none tracking-[-.035em] md:text-6xl">{fact.title}</h2>
                <p className="max-w-[460px] text-lg md:text-2xl">{fact.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className={`${gutter} pb-10`}>
        <div className={`${inner} flex flex-wrap items-center gap-x-8 py-4 text-muted`}>
          <a href={`mailto:support@bytecraft.cc?subject=${encodeURIComponent(`${app.name} support`)}`} className={`${footLink} font-black text-ink`}>
            support@bytecraft.cc
          </a>
          <Link href={`/privacy#${app.slug}`} className={footLink}>
            Privacy
          </Link>
          <Link href="/terms#apps" className={footLink}>
            Terms
          </Link>
        </div>
      </footer>
    </>
  );
}
