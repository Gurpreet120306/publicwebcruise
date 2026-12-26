import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.WEBCRUISE_SITE_URL;
  return url ? [{ url: new URL("/", url).href }] : [];
}
