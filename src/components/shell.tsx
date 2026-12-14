import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

// The frame every main page shares. The header sits outside the container so it stays fixed everywhere.
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="[container-type:inline-size]">
        <main id="top">{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}
