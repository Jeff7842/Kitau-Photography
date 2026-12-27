import type { MetadataRoute } from "next";
import { portfolioTypes } from "@/content/navigation";
import { services } from "@/content/services";
import { branches } from "@/content/site";
import { siteUrl } from "@/lib/flags";

/** The list of pages Google reads. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/studio",
    ...branches.map((b) => `/studio/${b.slug}`),
    "/portfolio",
    ...portfolioTypes.map((t) => `/portfolio/${t.slug}`),
    "/pricing",
    "/how-booking-works",
    "/resources/prepare",
    "/faqs",
    "/contact",
    "/book",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${siteUrl ?? "http://localhost:3000"}${path}` }));
}
