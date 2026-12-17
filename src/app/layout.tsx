import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { site } from "@/lib/site";
import CursorAtmosphere from "@/components/motion/CursorAtmosphere";
import StructuredData from "@/components/seo/StructuredData";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hotepo Setonyon | AI Solutions Builder & Digital Growth Strategist",
    template: "%s | Hotepo Setonyon",
  },
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Hotepo Setonyon | AI Solutions Builder & Digital Growth Strategist",
    description: site.description,
    siteName: site.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hotepo Setonyon — AI Solutions Builder & Digital Growth Strategist" }],
  },
  twitter: { card: "summary_large_image", title: "Hotepo Setonyon | AI Solutions Builder & Digital Growth Strategist", description: site.description, images: ["/opengraph-image"] },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Script
          id="cinematic-opening-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: 'try { if (sessionStorage.getItem("hotepo-cinematic-opening") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.dataset.cinematicOpeningHidden = "true"; } catch { document.documentElement.dataset.cinematicOpeningHidden = "true"; }',
          }}
        />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <CursorAtmosphere />
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
