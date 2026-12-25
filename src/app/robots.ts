import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/flags";

/** Until the site has its public address, search engines are asked to stay out. */
export default function robots(): MetadataRoute.Robots {
  return siteUrl
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
