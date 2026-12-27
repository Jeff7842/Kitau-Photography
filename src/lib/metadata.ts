import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title, description and sharing card for one page. `path` is the page's own address. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: "en_KE",
      type: "website",
      images: [{ url: "/share.jpg", width: 1200, height: 630, alt: site.name }],
    },
  };
}
