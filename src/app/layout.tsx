import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { menuPanels } from "@/components/site/MenuPanels";
import { PrelineClient } from "@/components/site/PrelineClient";
import { branches, site } from "@/content/site";
import { siteUrl } from "@/lib/flags";
import { themeScript } from "@/lib/theme-script";
import { brandFontCss, standInFonts } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: { default: `${site.name} | Ruiru and Thika`, template: `%s | ${site.name}` },
  description: site.description,
  robots: siteUrl ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
  ],
};

/** Tells Google, in its own format, that Kitau is a business with two studios. */
const businessData = {
  "@context": "https://schema.org",
  "@graph": branches.map((branch) => ({
    "@type": "LocalBusiness",
    name: `${site.name}, ${branch.town}`,
    description: site.description,
    telephone: "+254702228528",
    ...(siteUrl && { url: `${siteUrl}/studio/${branch.slug}`, image: `${siteUrl}/share.jpg` }),
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.street,
      addressLocality: branch.town,
      addressCountry: "KE",
    },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={standInFonts} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {brandFontCss && <style dangerouslySetInnerHTML={{ __html: brandFontCss }} />}
      </head>
      <body>
        <a
          href="#content"
          className="sr-only z-50 bg-gold px-5 py-3 font-title font-bold text-on-gold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to the content
        </a>
        <Header panels={menuPanels()} />
        <main id="content">{children}</main>
        <Footer />
        <PrelineClient />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
        />
      </body>
    </html>
  );
}
