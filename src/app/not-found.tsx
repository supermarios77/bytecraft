import type { Metadata } from "next";
import Link from "next/link";
import { Poster } from "@/components/poster";
import { Shell } from "@/components/shell";
import { TYPE, THEMES } from "@/components/stage/themes";
import { pill } from "@/components/styles";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell>
      <Poster name="404" model="lens" theme="none">
        <div className="flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-[-.03em] md:text-5xl">Page not found</h2>
            <p className="mt-3 text-lg md:text-2xl">There is nothing at this address.</p>
          </div>
          <Link href="/" className={`${pill} focus-visible:outline-cool`} style={{ background: TYPE, color: THEMES.none.deep }}>
            Go to the home page
          </Link>
        </div>
      </Poster>
    </Shell>
  );
}
