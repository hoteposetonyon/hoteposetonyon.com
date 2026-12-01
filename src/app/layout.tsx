import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import CursorAtmosphere from "@/components/motion/CursorAtmosphere";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hotepo Setonyon | AI Solutions Builder & Digital Growth Strategist",
    template: "%s | Hotepo Setonyon",
  },
  description: site.description,
  openGraph: {
    type: "website",
    url: site.url,
    title: "Hotepo Setonyon | AI Solutions Builder & Digital Growth Strategist",
    description: site.description,
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><CursorAtmosphere />{children}</body>
    </html>
  );
}
