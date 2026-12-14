import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { PAGE } from "@/components/stage/themes";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"] });

// Browser chrome follows the dark page.
export const viewport: Viewport = { themeColor: PAGE.paper };

export const metadata: Metadata = {
  metadataBase: new URL("https://bytecraft.cc"),
  title: { default: "bytecraft", template: "%s · bytecraft" },
  description:
    "A small lab for software and machine learning.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${hanken.className} antialiased`}>{children}</body>
    </html>
  );
}
