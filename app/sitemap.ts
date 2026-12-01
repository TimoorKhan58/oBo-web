import type { MetadataRoute } from "next";
import { categories, policies, siteUrl } from "./store";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.OBO_PRIVATE_PREVIEW === "1") return [];
  const paths = ["", "/features", "/utilities", "/about", "/contact", ...policies.map(({ slug }) => `/${slug}`), ...categories.map(({ slug }) => `/groceries/${slug}`)];
  return paths.map(path => ({ url: `${siteUrl}${path}` }));
}
